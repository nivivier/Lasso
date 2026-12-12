<?php /** @var array $p */ /** @var ?array $ecriture */ /** @var array $candidates */
/** @var ?string $ok */ /** @var string $err */

$peutEcrire = peut_ecrire('pieces');
$id    = (int) $p['id'];
$etat  = piece_etat($p);
$retard = piece_en_retard($p);
$typeInfo = PIECE_TYPES[$p['type']] ?? PIECE_TYPES['autre'];
$jour = fn (?string $d): string => $d ? date('d.m.Y', strtotime($d)) : '';
$vide = '<span class="muted">—</span>';
// Les trois cartes se mettent côte à côte dès que la largeur le permet, SAUF
// quand « L'écriture » déroule la liste des écritures candidates : cinq
// colonnes ne se lisent pas dans un tiers de page, et cette carte-là prend
// alors toute la rangée. La condition reprend exactement la branche de la
// cascade plus bas qui rend ce tableau — si l'une bouge, l'autre doit suivre.
$ecrCandidates = !$ecriture
    && (string) $p['mode_paiement'] !== 'hors_compte'
    && $peutEcrire
    && $candidates;
// Le justificatif s'affiche sur la page quand le navigateur sait le rendre
// (fichier_prive_apercu_possible()) : lire un montant ou une date sur la pièce
// est le geste le plus fréquent de cet écran, et il passait jusqu'ici par un
// téléchargement, donc par un autre logiciel et un aller-retour.
$fichier = trim((string) $p['fichier']);
// ⚠️ L'existence du fichier SUR LE DISQUE fait partie de la condition, et pas
// seulement son nom en base. data/fichiers/ vit hors du dépôt : une
// restauration de sauvegarde, une copie du projet sur une autre machine ou un
// ménage laissent des pièces dont le nom de fichier survit à son contenu.
// route_piece_fichier() répond alors par une REDIRECTION vers cette page-ci —
// que le cadre d'aperçu suivait, affichant l'application entière dans sa
// propre carte « Le justificatif », à son tour avec un cadre dedans, et ainsi
// de suite jusqu'à la limite du navigateur.
$fichierPresent = $fichier !== '' && is_file(fichiers_prives_dir() . '/' . basename($fichier));
$apercu  = $fichierPresent && fichier_prive_apercu_possible((string) $p['mime']);
$urlApercu = '?p=piece_fichier&amp;apercu=1&amp;id=' . $id;
$estImage  = str_starts_with((string) $p['mime'], 'image/');
?>
<?php require __DIR__ . '/_module_tabs.php'; ?>
<?php require __DIR__ . '/_page_head_band.php'; ?>

<div class="module-content"><div class="module-content-inner">
<?= lien_retour_contextuel('?p=pieces', 'Pièces') ?>

<?php if ($ok === 'rapprochee'): ?><p class="ok flash">Pièce rattachée à l'écriture.</p>
<?php elseif ($ok === 'detachee'): ?><p class="ok flash">Pièce détachée de son écriture.</p>
<?php elseif ($ok === 'paiement'): ?><p class="ok flash">Paiement enregistré.</p>
<?php elseif ($ok !== null): ?><p class="ok flash">Pièce enregistrée.</p><?php endif; ?>
<?php // Les erreurs arrivent en CODE depuis la route : leur texte vit ici, et
      // une adresse forgée ne peut donc faire paraître que l'un de ces
      // messages-là. Même mécanique que ?p=pieces pour l'archive. ?>
<?php if ($err === 'fichier_absent'): ?><p class="err flash">Le fichier de cette pièce est introuvable sur le serveur.</p><?php endif; ?>

<div class="page-head page-head-bande">
    <div class="page-head-title">
        <h1><?= e((string) $p['libelle']) ?></h1>
        <?= piece_badge_html($p, $etat, $retard) ?>
    </div>
    <?php if ($peutEcrire): ?>
    <div class="head-actions">
        <?php // « Supprimer » n'est pas dans cette barre (docs/UI.md § 1) : il
              // vit au pied de la carte, en mode édition. Ici, ce qui mène
              // ailleurs, puis « Modifier » en dernier. ?>
        <?php if ((string) $p['type'] === 'quittance'): ?>
            <?php // Ce qui mène ailleurs avant ce qui agit (docs/UI.md § 1) :
                  // l'impression ouvre un document, « Modifier » change la
                  // fiche. ?>
            <a class="btn ghost" href="?p=quittance_imprimer&id=<?= $id ?>" target="_blank" rel="noopener"><?= icon('printer') ?> <span class="lbl">Imprimer</span></a>
        <?php endif; ?>
        <?php if ($fichierPresent): ?>
            <a class="btn ghost" href="?p=piece_fichier&id=<?= $id ?>"><?= icon('download') ?> <span class="lbl">Télécharger</span></a>
        <?php endif; ?>
        <a class="btn" href="?p=piece_form&id=<?= $id ?>"><?= icon('pencil') ?> <span class="lbl">Modifier</span></a>
    </div>
    <?php endif; ?>
</div>

<div class="cartes-rangee<?= $ecrCandidates ? ' cartes-rangee-2' : '' ?>">
    <div class="card">
        <h2 class="mt-0">La pièce</h2>
        <table class="kv-table">
            <tr><th>Type</th><td><?= icon($typeInfo['icone']) ?> <?= e($typeInfo['libelle']) ?></td></tr>
            <tr><th>Tiers</th><td><?= $p['tiers'] !== '' ? e((string) $p['tiers']) : $vide ?></td></tr>
            <tr><th>Montant</th><td class="<?= piece_sens_negatif($p) ? 'montant-neg' : 'montant-pos' ?>"><?= piece_montant_html($p) ?></td></tr>
            <tr><th>Date</th><td><?= $jour($p['date_piece']) !== '' ? e($jour($p['date_piece'])) : $vide ?></td></tr>
            <?php if ($p['date_echeance'] !== ''): ?>
            <tr><th>Échéance</th><td><?= $retard ? '<strong>' . e($jour($p['date_echeance'])) . '</strong>' : e($jour($p['date_echeance'])) ?></td></tr>
            <?php endif; ?>
            <tr><th>Catégorie présumée</th><td>
                <?php if (!empty($p['plan_compte_id'])): ?>
                    <?php $cat = compta_plan_map()[(int) $p['plan_compte_id']] ?? null; ?>
                    <?= $cat ? e((string) $cat['libelle']) : $vide ?>
                <?php else: ?><?= $vide ?><?php endif; ?>
            </td></tr>
            <?php if ($p['numero'] !== ''): ?>
            <tr><th>Numéro</th><td><code><?= e((string) $p['numero']) ?></code></td></tr>
            <?php endif; ?>
            <?php // Le même champ pour deux questions : le bénéficiaire d'une
                  // quittance, la personne à rembourser d'une note de frais
                  // (PIECE_TYPES['tiersPour']). ?>
            <?php if ($typeInfo['tiersPour'] !== ''): $b = piece_beneficiaire($p); ?>
            <tr><th><?= e($typeInfo['tiersPour']) ?></th><td>
                <?php if (!empty($p['structure_id'])): ?>
                    <a href="?p=structure&id=<?= (int) $p['structure_id'] ?>"><?= e($b['nom']) ?></a>
                <?php elseif (!empty($p['personne_id'])): ?>
                    <a href="?p=personne&id=<?= (int) $p['personne_id'] ?>"><?= e($b['nom']) ?></a>
                <?php else: ?>
                    <?= $b['nom'] !== '' ? e($b['nom']) : $vide ?>
                <?php endif; ?>
            </td></tr>
            <?php endif; ?>
            <?php if (trim((string) $p['notes']) !== ''): ?>
            <tr><th>Remarques</th><td><?= nl2br(e((string) $p['notes'])) ?></td></tr>
            <?php endif; ?>
        </table>

        <?php if ($fichierPresent): ?>
        <div class="piece-fichier mt-16">
            <?= icon('paperclip') ?>
            <a href="?p=piece_fichier&id=<?= $id ?>"><?= e((string) $p['nom_origine']) ?></a>
            <span class="muted small"><?= e(fichier_taille_lisible((int) $p['taille'])) ?></span>
        </div>
        <?php elseif ($fichier !== ''): ?>
        <?php // Le nom est en base, le fichier n'est plus là. Le dire, et dire
              // où il devrait être : c'est ce qui distingue une pièce déposée
              // sans justificatif d'une pièce dont le justificatif s'est
              // perdu, et seule la seconde demande qu'on redépose. ?>
        <p class="err small mt-16"><?= icon('paperclip') ?> <?= e((string) $p['nom_origine']) ?> — fichier introuvable sur le serveur<?= $peutEcrire ? '. À redéposer par « Modifier ».' : '.' ?></p>
        <?php elseif ((string) $p['origine'] === 'televersee'): ?>
        <p class="muted small mt-16">Aucun fichier joint.</p>
        <?php endif; ?>
    </div>

    <div class="card">
        <h2 class="mt-0">Le paiement</h2>
        <?php if ($etat === 'a_payer'): ?>
            <?php // LE geste courant : une facture se paie le 30, et son écriture
                  // n'arrive qu'à l'import du mois suivant. Sans ce bouton il
                  // faudrait rouvrir le formulaire entier pour poser une date. ?>
            <p class="muted">Cette pièce n'est pas encore payée<?= $p['date_echeance'] !== '' ? ', échéance au ' . e($jour($p['date_echeance'])) : '' ?>.</p>
            <?php if ($peutEcrire): ?>
            <form method="post" action="?p=piece_payee" class="form mt-16">
                <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
                <input type="hidden" name="id" value="<?= $id ?>">
                <div class="grid2">
                    <label>Payée le <input type="date" name="date_payee" value="<?= e(date('Y-m-d')) ?>"></label>
                    <label><span>Moyen</span>
                        <select name="mode_paiement">
                            <?php foreach (PIECE_MODES_PAIEMENT as $k => $lib): ?>
                            <option value="<?= e($k) ?>"><?= e($lib) ?></option>
                            <?php endforeach; ?>
                        </select>
                    </label>
                    <?php // Le montant réellement débité ne se connaît qu'au
                          // paiement ; laissé vide, l'équivalent reste « à
                          // préciser » jusqu'au rapprochement. ?>
                    <?php if (piece_devise_etrangere($p)): ?>
                    <label><span>Payé en CHF</span>
                        <span class="pct-input">
                            <input name="montant_chf" type="text" inputmode="decimal" placeholder="à préciser"
                                   value="<?= (float) $p['montant'] != 0.0 ? e(number_format(abs((float) $p['montant']), 2, '.', '')) : '' ?>">
                            <span class="pct-suffix">CHF</span>
                        </span>
                    </label>
                    <?php endif; ?>
                </div>
                <button type="submit" class="btn mt-16"><?= icon('check') ?> Marquer payée</button>
            </form>
            <?php endif; ?>
        <?php else: ?>
            <table class="kv-table">
                <tr><th>Payée le</th><td><?= e($jour($p['date_payee'])) ?></td></tr>
                <tr><th>Moyen</th><td><?= e(PIECE_MODES_PAIEMENT[$p['mode_paiement']] ?? '—') ?></td></tr>
            </table>
            <?php if ((string) $p['mode_paiement'] === 'hors_compte'): ?>
                <p class="muted small mt-16">Réglée hors du compte suivi : aucune écriture ne viendra, la pièce est classée.</p>
            <?php endif; ?>
        <?php endif; ?>
    </div>

<?php if (module_accessible('compta')): ?>
<div class="card<?= $ecrCandidates ? ' carte-pleine' : '' ?>">
    <h2 class="mt-0">L'écriture</h2>
    <?php if ($ecriture): ?>
        <table class="kv-table">
            <tr><th>Date</th><td><?= e($jour($ecriture['date_op'])) ?></td></tr>
            <tr><th>Compte</th><td><?= e((string) $ecriture['compte_libelle']) ?></td></tr>
            <tr><th>Libellé</th><td><?= e((string) $ecriture['texte']) ?></td></tr>
            <tr><th>Montant</th><td class="<?= (float) $ecriture['montant'] < 0 ? 'montant-neg' : 'montant-pos' ?>"><?= chf((float) $ecriture['montant']) ?></td></tr>
        </table>
        <?php if ($peutEcrire): ?>
        <form method="post" action="?p=piece_rapprocher" class="d-inline mt-16">
            <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
            <input type="hidden" name="piece_id" value="<?= $id ?>">
            <input type="hidden" name="ecriture_id" value="0">
            <button type="submit" class="btn ghost btn-sm"><?= icon('x') ?> Détacher</button>
        </form>
        <?php endif; ?>
    <?php elseif ((string) $p['mode_paiement'] === 'hors_compte'): ?>
        <p class="muted">Réglée hors du compte suivi : il n'y a pas d'écriture à chercher.</p>
    <?php elseif (!$peutEcrire): ?>
        <p class="muted">Pas encore rattachée à une écriture.</p>
    <?php elseif (!$candidates): ?>
        <p class="muted">Aucune écriture libre ne correspond. Les relevés s'importent une fois par mois : l'écriture viendra.</p>
    <?php else: ?>
        <?php // Triées par proximité — écart de montant d'abord, puis distance
              // de date : c'est ce qui met la bonne en tête neuf fois sur dix.
              // Rattacher NE LETTRE PAS l'écriture (docs/SPEC_PIECES.md § 8). ?>
        <p class="muted small">Les écritures les plus proches en montant et en date. Rattacher ne classe pas l'écriture : le lettrage reste un geste à part.</p>
        <div class="table-scroll mt-16">
        <table class="list">
            <thead><tr><th>Date</th><th>Compte</th><th>Libellé</th><th class="num">Montant</th><th></th></tr></thead>
            <tbody>
            <?php foreach (array_slice($candidates, 0, 12) as $c): ?>
                <tr>
                    <td class="nowrap"><?= e($jour($c['date_op'])) ?></td>
                    <td class="muted small"><?= e((string) $c['compte_libelle']) ?></td>
                    <td><?= e((string) ($c['tiers'] !== '' ? $c['tiers'] . ' — ' : '')) ?><span class="muted"><?= e(mb_substr((string) $c['texte'], 0, 70, 'UTF-8')) ?></span></td>
                    <td class="num <?= (float) $c['montant'] < 0 ? 'montant-neg' : 'montant-pos' ?>"><?= chf((float) $c['montant']) ?></td>
                    <td class="actions nowrap">
                        <form method="post" action="?p=piece_rapprocher" class="d-inline">
                            <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
                            <input type="hidden" name="piece_id" value="<?= $id ?>">
                            <input type="hidden" name="ecriture_id" value="<?= (int) $c['id'] ?>">
                            <button type="submit" class="btn btn-sm"><?= icon('check') ?> Rattacher</button>
                        </form>
                    </td>
                </tr>
            <?php endforeach; ?>
            </tbody>
        </table>
        </div>
    <?php endif; ?>
</div>
<?php endif; ?>

<?php if ($apercu): ?>
<?php // Sur toute la largeur : un justificatif se lit, et un tiers de page ne
      // se lit pas. La carte vient APRÈS les trois autres — ce qu'on doit
      // décider (payer, rapprocher) reste en haut, le document est dessous,
      // assez grand pour qu'on n'ait plus à l'ouvrir ailleurs. ?>
<div class="card carte-pleine">
    <div class="section-head mt-0">
        <h2 class="mt-0">Le justificatif</h2>
        <?php // « Agrandir » rouvre le même fichier dans la fenêtre d'aperçu
              // partagée (docs/UI.md § 7) : format feuille, Échap, clic hors
              // cadre. Une visionneuse de plus n'aurait rien apporté. ?>
        <div class="head-actions">
            <a class="btn ghost btn-sm" href="<?= $urlApercu ?>" data-preview target="_blank" rel="noopener"><?= icon('maximize') ?> <span class="lbl">Agrandir</span></a>
        </div>
    </div>
    <?php if ($estImage): ?>
        <a class="piece-apercu piece-apercu-image" href="<?= $urlApercu ?>" data-preview target="_blank" rel="noopener">
            <img src="<?= $urlApercu ?>" alt="Justificatif : <?= e((string) $p['nom_origine']) ?>" loading="lazy">
        </a>
    <?php else: ?>
        <?php // ⚠️ PAS d'attribut sandbox= sur ce cadre, et ce n'est pas un
              // oubli : Chrome refuse d'afficher un PDF dans un cadre marqué
              // sandbox — il le traite comme un téléchargement, qu'il bloque
              // ensuite (ERR_BLOCKED_BY_CLIENT), et le cadre reste blanc.
              // L'isolement vient donc de l'en-tête « CSP: sandbox » que la
              // réponse porte elle-même (lib/fichiers.php) : origine opaque,
              // aucun script, et le document est protégé de la même façon pour
              // qui ouvrirait l'URL directement — ce que l'attribut, lui, ne
              // couvrait pas. ?>
        <?php // Le fragment pilote la visionneuse PDF du navigateur (paramètres
              // d'ouverture normalisés) : largeur ajustée au cadre, volet des
              // vignettes replié. Sans lui, Chrome ouvre à 62 % avec les
              // vignettes dépliées — dans un cadre, il ne reste presque rien du
              // document. Un navigateur qui ne les connaît pas les ignore. ?>
        <iframe class="piece-apercu piece-apercu-cadre" src="<?= $urlApercu ?>#view=FitH&amp;navpanes=0&amp;toolbar=1"
                title="Justificatif : <?= e((string) $p['nom_origine']) ?>"
                referrerpolicy="no-referrer" loading="lazy"></iframe>
    <?php endif; ?>
</div>
<?php endif; ?>
</div>

<?php // « Supprimer » n'est pas sur cet écran (docs/UI.md § 1 et § 3) : un geste
      // dont on ne revient pas n'a pas à être à portée de clic quand on ne fait
      // que lire. Il vit dans l'en-tête de ?p=piece_form, avec « Enregistrer »,
      // comme pour une facture ou un employé. ?>
</div></div>
