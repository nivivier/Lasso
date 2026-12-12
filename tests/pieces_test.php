<?php
// Garde-fou des pièces comptables. Lancement : php tests/pieces_test.php
//
// Ce que ce fichier protège tient en une phrase : L'ÉTAT D'UNE ÉCRITURE ET
// CELUI D'UNE PIÈCE SE CALCULENT DEUX FOIS, en PHP pour l'affichage et en SQL
// pour les filtres et les compteurs. Deux implémentations de la même règle,
// c'est deux chances de dériver — et la dérive serait muette : l'écran dirait
// « 12 écritures sans pièce », le filtre en montrerait 9, et personne ne
// saurait laquelle a raison.
//
// Le test ne relit donc pas les règles une à une : il monte des cas, puis
// vérifie que les deux chemins tombent d'accord et que les états forment une
// PARTITION EXACTE — chaque écriture dans un état et un seul, sans trou ni
// recouvrement. C'est ce que l'œil ne peut pas vérifier sur six écrans.

declare(strict_types=1);

$tmp = sys_get_temp_dir() . '/lasso_pieces_' . bin2hex(random_bytes(6)) . '.sqlite';
define('APP_DB_PATH', $tmp);

require_once __DIR__ . '/../lib/config.php';
require_once __DIR__ . '/../lib/db.php';
require_once __DIR__ . '/../lib/helpers.php';
require_once __DIR__ . '/../lib/modules.php';
require_once __DIR__ . '/../lib/fichiers.php';
require_once __DIR__ . '/../lib/pieces.php';
// Les fonctions de saisie du formulaire (piece_champs_postes(), le signe du
// montant) vivent avec la route : c'est là que le POST est lu. Et les
// bénéficiaires se lisent par les constantes de lib/personnes.php.
require_once __DIR__ . '/../lib/personnes.php';
require_once __DIR__ . '/../lib/routes_pieces.php';
require_once __DIR__ . '/../lib/routes_salaires.php';


require_once __DIR__ . '/_outils.php';

$pdo = db();

// pieces_suggestions() passe par module_accessible(), donc par les droits de
// l'utilisateur COURANT : sans session elle rendrait un tableau vide, et les
// assertions du § 6 passeraient sans rien vérifier. On monte donc un compte
// qui a tout, comme l'application en a un.
$pdo->exec("INSERT INTO utilisateurs (id, email, mot_de_passe) VALUES (1, 'test@example.test', 'x')");
$permStmt = $pdo->prepare('INSERT OR REPLACE INTO utilisateur_permissions (utilisateur_id, module, niveau) VALUES (1, ?, ?)');
foreach (PERMISSION_MODULES as $m) {
    $permStmt->execute([$m, 'ecriture']);
}
$_SESSION = ['uid' => 1, 'last_activity' => time(), 'login_time' => time()];

// La base neuve est SEMÉE (seed_*, lib/db/schema.php) : on part donc d'un
// plan comptable et d'écritures qui existent déjà. On nettoie plutôt que de
// composer avec, pour que les décomptes ci-dessous portent sur des cas connus.
foreach (['pieces', 'ecritures', 'plan_comptes', 'comptes_bancaires'] as $t) {
    $pdo->exec("DELETE FROM $t");
}
$pdo->exec("INSERT INTO comptes_bancaires (id, libelle, iban) VALUES (1, 'Compte test', 'CH00TEST')");
$pdo->exec("INSERT INTO plan_comptes (id, libelle, sens, piece_attendue) VALUES (1, 'Loyer', 'charge', 1)");
$pdo->exec("INSERT INTO plan_comptes (id, libelle, sens, piece_attendue) VALUES (2, 'Frais bancaires', 'charge', 0)");

// Une écriture par cas, et un cas par état attendu.
$ecr = function (int $id, array $champs) use ($pdo): void {
    $champs += ['date_op' => '2026-01-10', 'texte' => 'E' . $id, 'montant' => -100.0];
    $cols = array_merge(['id', 'compte_bancaire_id', 'hash'], array_keys($champs));
    $vals = array_merge([$id, 1, 'h' . $id], array_values($champs));
    $pdo->prepare('INSERT INTO ecritures (' . implode(',', $cols) . ') VALUES (' . implode(',', array_fill(0, count($cols), '?')) . ')')
        ->execute($vals);
};
$ecr(1, []);                                            // rien du tout          → manquante
$ecr(2, ['plan_compte_id' => 1]);                       // lettrée, pièce due    → manquante
$ecr(3, ['plan_compte_id' => 2]);                       // catégorie dispensée   → dispensee
$ecr(4, ['piece_dispense_motif' => 'Pas de facture']);  // dispense isolée       → dispensee
$ecr(5, []);                                            // une pièce la justifie → piece
$pdo->exec("INSERT INTO pieces (libelle, montant, ecriture_id, date_payee, mode_paiement) VALUES ('Facture', -100, 5, '2026-01-10', 'compte')");

echo "1) Les cinq états d'une écriture\n";

$lignes = $pdo->query('SELECT e.*' . ECRITURE_PIECE_SELECT . ' FROM ecritures e ORDER BY e.id')->fetchAll();
$etats = [];
foreach ($lignes as $l) { $etats[(int) $l['id']] = ecriture_piece_etat($l); }
check('rien du tout → manquante', 'manquante', $etats[1] ?? '?');
check('lettrée dans une catégorie qui attend une pièce → manquante', 'manquante', $etats[2] ?? '?');
check('catégorie dispensée (plan_comptes.piece_attendue = 0) → dispensee', 'dispensee', $etats[3] ?? '?');
check('motif de dispense sur l\'écriture → dispensee', 'dispensee', $etats[4] ?? '?');
check('une pièce rattachée → piece', 'piece', $etats[5] ?? '?');

// ⚠️ Le justificatif le plus fort gagne : une écriture qui paie une fiche de
// salaire EST justifiée par elle, même si on lui a par ailleurs accroché une
// pièce et posé une dispense. Sans cet ordre, l'état dépendrait de celui des
// trois qu'on regarde en premier.
$pdo->exec("UPDATE ecritures SET piece_dispense_motif = 'motif' WHERE id = 5");
$l5 = $pdo->query('SELECT e.*' . ECRITURE_PIECE_SELECT . ' FROM ecritures e WHERE e.id = 5')->fetch();
check('une pièce l\'emporte sur une dispense', 'piece', ecriture_piece_etat($l5));
$pdo->exec("UPDATE ecritures SET piece_dispense_motif = '' WHERE id = 5");

echo "\n2) PHP et SQL disent la même chose\n";

// LE test de ce fichier. Les deux chemins existent pour des raisons
// différentes — l'un affiche une ligne déjà chargée, l'autre filtre sans rien
// charger — et rien dans le code ne les force à rester d'accord.
$parPhp = array_count_values($etats);
$ecarts = [];
foreach (ECRITURE_PIECE_ETATS as $etat) {
    $nSql = (int) $pdo->query('SELECT COUNT(*) FROM ecritures e WHERE ' . ecriture_piece_etat_sql($etat))->fetchColumn();
    $nPhp = $parPhp[$etat] ?? 0;
    if ($nSql !== $nPhp) {
        $ecarts[] = "$etat : PHP=$nPhp SQL=$nSql";
    }
}
check('aucun écart entre ecriture_piece_etat() et son SQL', [], $ecarts);

// Une partition : chaque écriture dans un état et un seul. Un recouvrement
// ferait compter deux fois la même ligne dans un filtre à deux cases cochées ;
// un trou la rendrait introuvable quelles que soient les cases.
$total = (int) $pdo->query('SELECT COUNT(*) FROM ecritures')->fetchColumn();
$somme = 0;
foreach (ECRITURE_PIECE_ETATS as $etat) {
    $somme += (int) $pdo->query('SELECT COUNT(*) FROM ecritures e WHERE ' . ecriture_piece_etat_sql($etat))->fetchColumn();
}
check('les cinq états partitionnent exactement les écritures', $total, $somme);

echo "\n3) Les trois états d'une pièce\n";

$pdo->exec("DELETE FROM pieces");
$pdo->exec("INSERT INTO pieces (id, libelle, montant, date_echeance) VALUES (1, 'Pas payée', -100, '2026-01-31')");
$pdo->exec("INSERT INTO pieces (id, libelle, montant, date_payee, mode_paiement) VALUES (2, 'Payée, pas rapprochée', -100, '2026-01-20', 'compte')");
$pdo->exec("INSERT INTO pieces (id, libelle, montant, date_payee, mode_paiement, ecriture_id) VALUES (3, 'Rapprochée', -100, '2026-01-20', 'compte', 1)");
$pdo->exec("INSERT INTO pieces (id, libelle, montant, date_payee, mode_paiement) VALUES (4, 'Espèces', -40, '2026-01-05', 'hors_compte')");

$pieces = [];
foreach ($pdo->query('SELECT * FROM pieces ORDER BY id') as $p) { $pieces[(int) $p['id']] = $p; }
check('sans date de paiement → à payer', 'a_payer', piece_etat($pieces[1]));
check('payée, sans écriture → à rapprocher', 'a_rapprocher', piece_etat($pieces[2]));
check('payée et rapprochée → classée', 'classee', piece_etat($pieces[3]));
// ⚠️ Sans ce cas, une dépense réglée en espèces serait restée à vie dans « à
// rapprocher » : aucune écriture ne viendra jamais la solder.
check('réglée hors du compte suivi → classée, sans écriture', 'classee', piece_etat($pieces[4]));

$ecartsP = [];
foreach (array_keys(PIECE_ETATS) as $etat) {
    $nSql = (int) $pdo->query('SELECT COUNT(*) FROM pieces p WHERE ' . piece_etat_sql($etat))->fetchColumn();
    $nPhp = count(array_filter($pieces, fn ($p) => piece_etat($p) === $etat));
    if ($nSql !== $nPhp) {
        $ecartsP[] = "$etat : PHP=$nPhp SQL=$nSql";
    }
}
check('aucun écart entre piece_etat() et son SQL', [], $ecartsP);
check('les trois états partitionnent exactement les pièces', count($pieces), array_sum(
    array_map(fn ($e) => (int) $pdo->query('SELECT COUNT(*) FROM pieces p WHERE ' . piece_etat_sql($e))->fetchColumn(), array_keys(PIECE_ETATS))
));

echo "\n4) Le retard\n";

// Une pièce déjà payée n'est jamais « en retard », même si l'échéance est
// passée : le geste a été fait. C'est l'erreur qu'un simple « échéance < ce
// jour » aurait commise, et elle aurait teinté d'ambre des lignes réglées.
check('échéance passée et pas payée → en retard', true, piece_en_retard($pieces[1], '2026-02-10'));
check('échéance passée mais payée → pas en retard', false, piece_en_retard($pieces[2] + ['date_echeance' => '2026-01-31'], '2026-02-10'));
check('échéance à venir → pas en retard', false, piece_en_retard($pieces[1], '2026-01-15'));
check('sans échéance → jamais en retard', false, piece_en_retard($pieces[4], '2030-01-01'));

echo "\n5) Les tables se répondent\n";

// Un type, un mode ou un état dont l'icône ou le libellé manque s'affiche vide
// sans rien signaler — le même piège que les statuts de structure.
check('chaque état d\'écriture a son libellé', [], array_values(array_diff(ECRITURE_PIECE_ETATS, array_keys(ECRITURE_PIECE_LIBELLES))));
check('chaque état d\'écriture a son icône', [], array_values(array_diff(ECRITURE_PIECE_ETATS, array_keys(ECRITURE_PIECE_ICONES))));
$sansTrace = [];
foreach (ECRITURE_PIECE_ICONES as $etat => $nom) {
    // « manquante » n'a volontairement pas d'icône : c'est son absence qui se
    // lit dans la colonne.
    if ($nom !== '' && trim(icone_chemins($nom)) === '') { $sansTrace[] = $etat . ' → ' . $nom; }
}
check('chaque icône d\'état a son tracé', [], $sansTrace);
$sansTraceType = [];
foreach (PIECE_TYPES as $k => $t) {
    if (trim(icone_chemins($t['icone'])) === '') { $sansTraceType[] = $k . ' → ' . $t['icone']; }
}
check('chaque type de pièce a son tracé d\'icône', [], $sansTraceType);

echo "\n6) Les rapprochements proposés\n";

$pdo->exec("DELETE FROM pieces");
$pdo->exec("DELETE FROM ecritures");
$ecr(10, ['date_op' => '2026-03-01', 'montant' => -1200.0, 'texte' => 'LOYER MARS']);
$ecr(11, ['date_op' => '2026-05-01', 'montant' => -1200.0, 'texte' => 'LOYER MAI']);
$ecr(12, ['date_op' => '2026-03-20', 'montant' => -480.0,  'texte' => 'PAIEMENT SWISSCOM SA']);
$ecr(13, ['date_op' => '2026-03-21', 'montant' => -999.0,  'texte' => 'AUTRE CHOSE']);

// Une facture de loyer payée le 1er mars. Son écriture du 1er mars est déjà
// prise : la suivante est à 61 jours, hors fenêtre.
$pdo->exec("INSERT INTO pieces (id, libelle, tiers, montant, date_payee, mode_paiement, ecriture_id) VALUES (20, 'Déjà liée', 'Régie', -1200, '2026-03-01', 'compte', 10)");
$pdo->exec("INSERT INTO pieces (id, libelle, tiers, montant, date_payee, mode_paiement) VALUES (21, 'Loyer mars', 'Régie', -1200, '2026-03-01', 'compte')");
$sugg = pieces_suggestions();
// ⚠️ LE piège qui a réellement mordu : avec execute([...]), PDO lie la fenêtre
// en CHAÎNE, et SQLite tient alors tout nombre pour inférieur à tout texte —
// « 61 <= '45' » est vrai. La fenêtre ne filtrait rien et le loyer de mai se
// proposait pour la facture de mars.
check('une écriture hors de la fenêtre de 45 jours n\'est pas proposée', [], array_map(
    fn ($s) => (int) $s['ecriture']['id'],
    array_values(array_filter($sugg, fn ($s) => (int) $s['piece']['id'] === 21))
));

// Le nom retrouvé dans le libellé : c'est lui qui fait la différence entre
// « probablement » et « sûrement », et qui décide des lignes pré-cochées.
$pdo->exec("INSERT INTO pieces (id, libelle, tiers, montant, date_payee, mode_paiement) VALUES (22, 'Abonnement', 'Swisscom', -480, '2026-03-18', 'compte')");
$sugg = pieces_suggestions();
$pour22 = array_values(array_filter($sugg, fn ($s) => (int) $s['piece']['id'] === 22));
check('le nom du tiers retrouvé dans le libellé → proposé', 1, count($pour22));
check('…et signalé comme reconnu par le nom', true, $pour22 ? (bool) $pour22[0]['par_nom'] : false);
check('…sur la bonne écriture', 12, $pour22 ? (int) $pour22[0]['ecriture']['id'] : 0);

// Un tiers trop court se retrouverait dans la moitié des libellés.
check('un tiers de moins de trois lettres ne vaut pas reconnaissance', false,
    pieces_nom_present('AB', ['texte' => 'VIREMENT ABC SARL']));
check('la casse ne compte pas', true,
    pieces_nom_present('swisscom', ['texte' => 'PAIEMENT SWISSCOM SA']));

// Une pièce réglée hors du compte n'attend aucune écriture : la proposer
// serait proposer un rapprochement qui n'a pas lieu d'être.
$pdo->exec("INSERT INTO pieces (id, libelle, tiers, montant, date_payee, mode_paiement) VALUES (23, 'Espèces', 'Swisscom', -480, '2026-03-18', 'hors_compte')");
$sugg = pieces_suggestions();
check('une pièce réglée hors du compte n\'est jamais proposée', [], array_values(array_filter(
    array_map(fn ($s) => (int) $s['piece']['id'], $sugg), fn ($id) => $id === 23
)));

// Une écriture ne peut être proposée qu'une fois : valider deux suggestions
// qui la désignent donnerait deux pièces sur le même paiement.
$ecrProposees = array_map(fn ($s) => (int) $s['ecriture']['id'], $sugg);
check('aucune écriture proposée deux fois', count($ecrProposees), count(array_unique($ecrProposees)));

echo "\n7) L'icône de la colonne « Pièce » mène à la preuve\n";

// La requête doit rapporter de quoi FAIRE le lien, pas seulement de quoi
// afficher l'état : sans piece_id, l'icône serait là et ne mènerait nulle part.
// L'écriture 10 porte la pièce 20, posées au § 6.
$ligne = $pdo->query('SELECT e.*' . ECRITURE_PIECE_SELECT . ' FROM ecritures e WHERE e.id = 10')->fetch();
check('l\'écriture de référence est bien là', 'piece', ecriture_piece_etat($ligne ?: []));
check('ECRITURE_PIECE_SELECT rapporte l\'identifiant de la pièce', 20, (int) $ligne['piece_id']);
check('une pièce jointe → lien vers la pièce', '?p=piece&id=20', ecriture_piece_href($ligne, 'piece'));

// Une dispense n'est pas un document et une pièce manquante n'en est pas un
// non plus : il n'y a rien à ouvrir, et une icône cliquable qui ne mène nulle
// part ment.
$nue = $pdo->query('SELECT e.*' . ECRITURE_PIECE_SELECT . ' FROM ecritures e WHERE e.id = 13')->fetch();
check('une dispense n\'a pas de lien', '', ecriture_piece_href($nue, 'dispensee'));
check('une pièce manquante n\'a pas de lien', '', ecriture_piece_href($nue, 'manquante'));

// Le lien passe aussi par module_accessible() — un module éteint ou un compte
// sans accès ne doit pas se voir proposer une porte que le dispatcher
// refermerait. Ce basculement n'est PAS vérifié ici : param() et les
// permissions sont mémoïsées pour la durée d'une requête (c'est leur raison
// d'être), et l'application écrit puis redirige. Un test en cours de route ne
// lirait que le cache, et passerait au vert quoi qu'on change.

echo "\n8) Ce que le formulaire renvoie\n";

// ⚠️ Le SENS vient du TYPE et non d'un menu, sauf pour « autre ». Une facture
// reçue enregistrée en recette fausserait les comptes sans rien signaler, et
// c'est exactement ce qu'un menu posé sur tous les types rendait possible.
$poste = function (array $champs): array {
    $_POST = $champs;
    return piece_champs_postes();
};

$c = $poste(['type' => 'facture_recue', 'montant' => '240.00', 'sens' => 'recette']);
check('une facture reçue est une dépense, même si « recette » est posté', -240.0, $c['montant']);
$c = $poste(['type' => 'quittance', 'montant' => '80', 'sens' => 'depense']);
check('une quittance est une recette, même si « dépense » est posté', 80.0, $c['montant']);
$c = $poste(['type' => 'remboursement', 'montant' => "1'240.50"]);
check('une note de frais est une dépense', -1240.5, $c['montant']);
check('…et les apostrophes des milliers ne gênent pas', true, $c['montant'] === -1240.5);

// « Autre » est le seul type qui laisse la question ouverte : là, le menu fait foi.
check('« autre » en recette', 15.0, $poste(['type' => 'autre', 'montant' => '15', 'sens' => 'recette'])['montant']);
check('« autre » en dépense', -15.0, $poste(['type' => 'autre', 'montant' => '15', 'sens' => 'depense'])['montant']);
check('« autre » sans sens posté → dépense', -15.0, $poste(['type' => 'autre', 'montant' => '15'])['montant']);

// Le moyen de paiement vient d'une CASE, plus d'un menu. Les deux invariantes
// d'avant tiennent : pas de date, pas de mode ; une date sans case = compte.
check('payée, case décochée → depuis le compte suivi', 'compte',
    $poste(['type' => 'ticket', 'montant' => '10', 'date_payee' => '2026-03-01'])['mode_paiement']);
check('payée, case cochée → hors du compte suivi', 'hors_compte',
    $poste(['type' => 'ticket', 'montant' => '10', 'date_payee' => '2026-03-01', 'hors_compte' => '1'])['mode_paiement']);
check('pas de date de paiement → aucun mode', '',
    $poste(['type' => 'ticket', 'montant' => '10', 'hors_compte' => '1'])['mode_paiement']);

// Le type inconnu ne passe pas : il retombe sur le plus courant plutôt que
// d'entrer en base et de rendre une pièce illisible par PIECE_TYPES.
check('un type inconnu retombe sur la facture reçue', 'facture_recue',
    $poste(['type' => 'inexistant', 'montant' => '10'])['type']);
$_POST = [];

echo "\n9) Chaque type sait ce que le formulaire doit en faire\n";

// Une clé oubliée sur un type ne se verrait qu'à l'usage : un champ qui ne
// paraît pas, un signe qui ne s'applique pas. Le formulaire et son script
// lisent ces clés-là, toutes.
$manques = [];
foreach (PIECE_TYPES as $cle => $t) {
    foreach (['libelle', 'icone', 'echeance', 'sens', 'paye', 'tiersPour', 'nouveau', 'aide'] as $k) {
        if (!array_key_exists($k, $t)) { $manques[] = "$cle.$k"; }
    }
    if (!in_array($t['sens'], ['', 'depense', 'recette'], true)) { $manques[] = "$cle.sens = " . $t['sens']; }
}
check('aucune clé manquante dans PIECE_TYPES', [], $manques);
check('un seul type laisse le sens ouvert', ['autre'], array_keys(array_filter(
    PIECE_TYPES, fn ($t) => $t['sens'] === ''
)));

echo "\n10) À qui la pièce s'adresse\n";

// ⚠️ Les EMPLOYÉS sortent du lot et passent devant : rembourser une avance,
// c'est neuf fois sur dix rembourser l'un d'eux, et ils sont dix là où le
// carnet en compte trois mille. Noyés dans « Personnes », il fallait les y
// chercher par leur nom en sachant déjà comment il s'écrit.
$pdo->exec("DELETE FROM employes");
$pdo->exec("INSERT INTO personnes (id, prenom, nom) VALUES (900, 'Jeanne', 'Aubert')");
$pdo->exec("INSERT INTO personnes (id, prenom, nom) VALUES (901, 'Paul', 'Berger')");
$pdo->exec("INSERT INTO personnes (id, prenom, nom) VALUES (902, 'Rose', 'Clerc')");
$pdo->exec("INSERT INTO employes (id, personne_id, actif) VALUES (90, 900, 1)");
$pdo->exec("INSERT INTO employes (id, personne_id, actif) VALUES (91, 902, 0)");
$pdo->exec("INSERT INTO employes (id, personne_id, actif) VALUES (92, NULL, 1)");

$options = piece_beneficiaires_options();
$parGroupe = [];
foreach ($options as $o) { $parGroupe[$o['groupe']][] = $o['val']; }

check('un employé actif paraît sous « Employés »', ['p:900'], $parGroupe['Employés'] ?? []);
check('…et c'."'".'est bien sa PERSONNE qu'."'".'on désigne', 'p:900', $options[0]['val'] ?? '');
check('« Employés » vient en premier', 'Employés', $options[0]['groupe'] ?? '');

// Un employé rendu inactif n'est plus quelqu'un à qui l'association doit de
// l'argent : il reste dans le carnet, pas dans la liste de tête.
check('un employé inactif ne paraît pas sous « Employés »', false,
    in_array('p:902', $parGroupe['Employés'] ?? [], true));
check('…mais reste joignable comme personne', true,
    in_array('p:902', $parGroupe['Personnes'] ?? [], true));

// Deux lignes identiques dans le même menu feraient hésiter sans rien apporter.
check('un employé ne reparaît pas sous « Personnes »', false,
    in_array('p:900', $parGroupe['Personnes'] ?? [], true));
check('aucune valeur en double, tous groupes confondus',
    count($options), count(array_unique(array_column($options, 'val'))));

// Un employé sans identité rattachée ne désigne personne : l'inscrire aurait
// produit une entrée « p:0 » que piece_champs_postes() aurait jetée en silence.
check('un employé sans personne est ignoré', false,
    in_array('p:0', array_column($options, 'val'), true));

// --- 11. Aperçu d'un justificatif ------------------------------------------
// L'aperçu de ?p=piece sert le fichier « inline » au lieu de le faire
// télécharger. Deux invariantes, parce que c'est la seule entorse à la règle
// « Content-Disposition: attachment, toujours » de lib/fichiers.php :
//
//   — on ne peut afficher que ce qu'on accepte de recevoir. Un type présent
//     dans la liste d'aperçu mais absent de la liste de dépôt serait du code
//     mort qui donne l'illusion d'une permission ;
//   — rien d'exécutable. Les formats bureautiques et le HEIC restent dehors :
//     le premier n'est pas affichable par un navigateur, le second ne l'est
//     que par Safari.
$horsDepot = array_values(array_diff(FICHIERS_PRIVES_APERCU, array_keys(FICHIERS_PRIVES_MIMES)));
check('aucun type affichable qui ne soit pas acceptable au dépôt', [], $horsDepot);
check('un .docx ne s\'affiche pas', false,
    fichier_prive_apercu_possible('application/vnd.openxmlformats-officedocument.wordprocessingml.document'));
check('un HEIC ne s\'affiche pas', false, fichier_prive_apercu_possible('image/heic'));
check('un PDF s\'affiche', true, fichier_prive_apercu_possible('application/pdf'));
check('un PNG s\'affiche', true, fichier_prive_apercu_possible('image/png'));
check('un type inconnu ne s\'affiche pas', false, fichier_prive_apercu_possible('text/html'));

// --- 12. Les quittances : une série sans trou --------------------------------
// Une quittance est un document que Lasso PRODUIT : elle naît numérotée, et son
// numéro ne change plus. Deux règles le tiennent, et toutes deux manquaient —
// la numérotation n'était écrite qu'à la création, et rien n'empêchait de
// défaire une quittance déjà numérotée.
$pdo->exec("DELETE FROM pieces");
$champsQ = ['type' => 'quittance', 'date_piece' => '2026-05-04'];
$champsT = ['type' => 'ticket',    'date_piece' => '2026-05-04'];

check('une quittance créée reçoit origine et numéro',
    ['origine' => 'emise', 'numero' => 'Q-2026-001'], piece_numerotation(null, $champsQ));
check('une pièce d\'un autre type n\'en reçoit pas', [], piece_numerotation(null, $champsT));

// LE cas qui manquait : le type se change en modifiant la pièce. Sans cette
// règle, la quittance repartait avec origine='televersee' et un numéro vide —
// imprimable, mais sans référence, donc inutilisable comme pièce comptable.
check('devenir une quittance par modification numérote aussi',
    ['origine' => 'emise', 'numero' => 'Q-2026-001'],
    piece_numerotation(['type' => 'autre', 'numero' => ''], $champsQ));
check('une quittance déjà numérotée ne se renumérote pas', [],
    piece_numerotation(['type' => 'quittance', 'numero' => 'Q-2026-001'], $champsQ));

// Le numéro est tiré d'une série sans trou : lui retirer son type laisserait un
// « Q-2026-001 » que plus rien ne réattribuerait.
check('une quittance numérotée ne change plus de type', 'quittance',
    piece_type_retenu(['type' => 'quittance', 'numero' => 'Q-2026-001'], 'autre'));
check('…mais une quittance sans numéro le peut encore', 'autre',
    piece_type_retenu(['type' => 'quittance', 'numero' => ''], 'autre'));
check('à la création, le type posté fait foi', 'ticket', piece_type_retenu(null, 'ticket'));

// La série se poursuit sur ce qui est EN BASE, création et modification
// confondues : les deux chemins appellent la même fonction.
$pdo->exec("INSERT INTO pieces (type, libelle, montant, origine, numero) VALUES ('quittance', 'Q1', 50, 'emise', 'Q-2026-001')");
check('la série se poursuit après une quittance existante',
    ['origine' => 'emise', 'numero' => 'Q-2026-002'], piece_numerotation(null, $champsQ));
$pdo->exec("DELETE FROM pieces");

// --- 13. Les dates se valident -----------------------------------------------
// piece_etat() lit date_payee comme un booléen (« payée ou non ») et tout le
// reste la compare à d'autres dates. Une valeur qui n'est pas une date rendait
// la pièce payée et faussait les comparaisons en silence.
$_POST = ['type' => 'facture_recue', 'montant' => '10', 'date_payee' => 'bientôt',
          'date_piece' => '2026-02-30', 'date_echeance' => '2026-03-15'];
$c = piece_champs_postes();
check('une date de paiement illisible ne rend pas la pièce payée', '', $c['date_payee']);
check('…et la pièce reste « à payer »', 'a_payer', piece_etat($c));
check('un 30 février est refusé, pas « roulé » au 2 mars', '', $c['date_piece']);
check('une vraie date passe', '2026-03-15', $c['date_echeance']);
$_POST = [];

// --- 14. L'aperçu exige le fichier SUR LE DISQUE -----------------------------
// data/fichiers/ vit hors du dépôt : une restauration, une copie du projet ou
// un ménage laissent des pièces dont le nom de fichier survit à son contenu.
// route_piece_fichier() répond alors par une redirection vers ?p=piece — que le
// cadre d'aperçu suivait, affichant l'application entière dans sa propre carte
// « Le justificatif », à son tour avec un cadre dedans. Le garde-fou est
// structurel faute de pouvoir rendre la vue ici : ce qui compte est que la
// condition ne retombe jamais sur le seul nom en base.
$vuePiece = (string) file_get_contents(__DIR__ . '/../views/piece.php');
check('la vue vérifie la présence du fichier sur le disque', true,
    (bool) preg_match('/\$fichierPresent\s*=.*is_file\(/', $vuePiece));
check('…et c\'est cette vérification qui commande l\'aperçu', true,
    (bool) preg_match('/\$apercu\s*=\s*\$fichierPresent\b/', $vuePiece));
// Le cadre ne doit pas davantage pouvoir charger la page qui le contient.
check('aucune erreur libre ne transite plus par l\'URL', false,
    str_contains((string) file_get_contents(__DIR__ . '/../lib/routes_pieces.php'),
                 "'err' => 'Fichier introuvable sur le serveur.'"));

// --- 15. Le bénéficiaire suit le CARNET, pas le droit d'administrateur -------
// Les personnes ont appartenu au cœur de l'application faute de module qui pût
// les porter ; le carnet d'adresses est ce module (index.php, ?p=personnes).
// Resté sur peut_lire('coeur'), le groupe « Personnes » du menu bénéficiaire
// était réservé aux ADMINISTRATEURS : un trésorier qui a le carnet voyait les
// structures et pas les personnes, alors qu'il les ouvre une par une à côté.
//
// Le test est structurel : permissions_utilisateur_courant() garde ses droits
// dans un `static`, on ne peut donc pas rejouer la fonction sous un autre
// compte dans le même processus — et le compte de la section 10 a tout, ce qui
// est précisément pourquoi elle ne voyait rien.
$srcPieces = (string) file_get_contents(__DIR__ . '/../lib/routes_pieces.php');
preg_match('/function piece_beneficiaires_options\(\).*?\n}/s', $srcPieces, $m);
$srcBenef = $m[0] ?? '';
check('piece_beneficiaires_options() existe et se relit', true, $srcBenef !== '');
check('les personnes passent par le carnet', true, str_contains($srcBenef, "module_accessible('carnet')"));
check('et plus par le droit d\'administrateur', false, str_contains($srcBenef, "peut_lire('coeur')"));
// Les trois groupes sont derrière module_accessible() et non module_actif() :
// un module allumé pour l'installation n'est pas un module ouvert à ce compte.
check('aucun groupe derrière module_actif() seul', false, str_contains($srcBenef, 'module_actif('));

// --- 16. Une pièce en devise étrangère ---------------------------------------
// `montant` reste l'équivalent CHF — c'est lui que lit tout le reste — et le
// montant d'origine part dans montant_devise. Un équivalent vide vaut 0 :
// « à préciser ». L'écriture rapprochée le fixe toujours.
$_POST = ['type' => 'facture_recue', 'montant' => '240', 'devise' => 'EUR', 'montant_chf' => ''];
$c = piece_champs_postes();
check('la devise est retenue', 'EUR', $c['devise']);
check('le montant d\'origine est signé comme la pièce', -240.0, $c['montant_devise']);
check('sans équivalent, le montant CHF est à préciser (0)', 0.0, $c['montant']);
$_POST['montant_chf'] = '231.40';
check('l\'équivalent saisi devient le montant CHF, signé', -231.4, piece_champs_postes()['montant']);
$_POST = ['type' => 'facture_recue', 'montant' => '50', 'devise' => 'XYZ'];
$c = piece_champs_postes();
check('une devise inconnue retombe sur CHF', 'CHF', $c['devise']);
check('…le montant saisi est alors le montant CHF', -50.0, $c['montant']);
check('…et rien en devise', 0.0, $c['montant_devise']);
$_POST = [];
check('les colonnes postées existent toutes', [], array_diff(array_keys($c),
    array_column($pdo->query('PRAGMA table_info(pieces)')->fetchAll(), 'name')));

$pdo->exec("DELETE FROM ecritures");
$pdo->exec("DELETE FROM pieces");
$ecr(30, ['montant' => -233.15, 'date_op' => '2026-04-02']);
$ecr(31, ['montant' => -999.00, 'date_op' => '2026-06-30']);
$ecr(32, ['montant' => 500.00,  'date_op' => '2026-04-01']);
$pdo->exec("INSERT INTO pieces (id, libelle, montant, devise, montant_devise, date_echeance)
            VALUES (40, 'Facture Paris', 0, 'EUR', -240, '2026-04-01')");
$pc = piece_charger(40);
check('le montant affiché est celui d\'origine', true, str_contains(piece_montant_html($pc), 'EUR'));
check('…avec un équivalent à préciser', true, str_contains(piece_montant_html($pc), 'CHF à préciser'));
check('une pièce en devise à 0 CHF garde son sens', true, piece_sens_negatif($pc));
$cand = array_column(pieces_ecritures_rapprochables($pc), 'id');
check('sans équivalent : seules les dépenses, la plus proche en date d\'abord', [30, 31], array_map('intval', $cand));
piece_rapprocher(40, 30);
$pc = piece_charger(40);
check('rapprochée, la pièce prend le montant de l\'écriture', -233.15, $pc['montant']);
check('…garde son montant d\'origine', -240.0, $pc['montant_devise']);
check('…et l\'équivalent n\'est plus « approché »', false, str_contains(piece_montant_html($pc), '≈'));
// Même une estimation saisie cède devant l'écriture.
$pdo->exec("UPDATE pieces SET ecriture_id = NULL, montant = -230 WHERE id = 40");
piece_rapprocher(40, 30);
check('l\'écriture remplace l\'estimation', -233.15, piece_charger(40)['montant']);
// Le menu du trombone (?p=compta_ecritures) : seules les pièces encore libres.
$pdo->exec("INSERT INTO pieces (id, libelle, montant, mode_paiement, date_payee) VALUES (42, 'Espèces', -20, 'hors_compte', '2026-04-01')");
$pdo->exec("INSERT INTO pieces (id, libelle, montant) VALUES (43, 'Libre', -50)");
$libres = array_map('intval', array_column(pieces_libres(), 'id'));
check('pieces_libres() garde une pièce sans écriture', true, in_array(43, $libres, true));
check('…écarte une pièce rapprochée', false, in_array(40, $libres, true));
check('…et une pièce réglée hors des comptes suivis', false, in_array(42, $libres, true));
// Une pièce en CHF ne se laisse jamais réécrire par le rapprochement.
$pdo->exec("INSERT INTO pieces (id, libelle, montant) VALUES (41, 'En CHF', -1000)");
piece_rapprocher(41, 31);
check('une pièce en CHF garde son montant', -1000.0, piece_charger(41)['montant']);
$pdo->exec("DELETE FROM pieces");

echo "\n17) Le trombone propose aussi les fiches de salaire\n";
$pdo->exec("INSERT INTO personnes (id, prenom, nom) VALUES (990, 'Ada', 'Test')");
$pdo->exec("INSERT INTO employes (id, personne_id) VALUES (990, 990)");
$colsFiche = ['employe_id' => 990, 'annee' => 2026, 'mois' => 3];
foreach ($pdo->query('PRAGMA table_info(fiches)') as $c) {
    if ((int) $c['notnull'] === 1 && $c['dflt_value'] === null && !isset($colsFiche[$c['name']]) && $c['name'] !== 'id') {
        $colsFiche[$c['name']] = str_contains(strtolower((string) $c['type']), 'text') ? '' : 0;
    }
}
foreach ([91 => 3, 92 => 4] as $fid => $mois) {
    $v = ['id' => $fid, 'mois' => $mois, 'salaire_net' => 1000] + $colsFiche;
    $pdo->prepare('INSERT INTO fiches (' . implode(',', array_keys($v)) . ') VALUES (' . implode(',', array_fill(0, count($v), '?')) . ')')
        ->execute(array_values($v));
}
$ecr(50, ['montant' => -1000.0, 'date_op' => '2026-03-25']);
$ecr(51, ['montant' => 1000.0, 'date_op' => '2026-03-25']);
$ids = fn () => array_map('intval', array_column(fiches_libres(), 'id'));
check('fiches_libres() rend les fiches qu\'aucune écriture ne paie', [92, 91], $ids());
check('un crédit ne reçoit pas de fiche', false, fiche_rapprocher(91, 51));
check('un débit libre la reçoit', true, fiche_rapprocher(91, 50));
check('…dans les deux sens', [50, 91], [(int) $pdo->query('SELECT ecriture_id FROM fiches WHERE id = 91')->fetchColumn(),
                                       (int) $pdo->query('SELECT fiche_id FROM ecritures WHERE id = 50')->fetchColumn()]);
check('…la fiche prend la date de l\'écriture', '2026-03-25', $pdo->query('SELECT date_paiement FROM fiches WHERE id = 91')->fetchColumn());
check('…et quitte le menu', [92], $ids());
check('une écriture déjà prise ne reçoit pas une 2e fiche', false, fiche_rapprocher(92, 50));
check('l\'écriture compte comme justifiée', 'fiche', ecriture_piece_etat($pdo->query('SELECT * FROM ecritures WHERE id = 50')->fetch()));

@unlink($tmp);
foreach (['-wal', '-shm'] as $suf) { @unlink($tmp . $suf); }

echo "\n$tests tests, $fails échec(s)\n";
exit($fails > 0 ? 1 : 0);
