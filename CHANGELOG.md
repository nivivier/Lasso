# Journal des versions

Toutes les modifications notables de Lasso. Format inspiré de
[Keep a Changelog](https://keepachangelog.com/fr/) ; versionnage
[sémantique](https://semver.org/lang/fr/).

Les nouveautés arrivent d'abord sur le canal **test** (section « Non publié »),
puis sont promues sur le canal **stable** en figeant une version.

## [Non publié]

## [3.4.5] — 2026-12-12

### Modifié
- **Comptes annuels** : « Clôturer » (et « Rouvrir ») passe dans le menu
  « … » de la page, avec l'aperçu.
- **Analyse d'un axe** : le filtre des années est dans le cadre central de
  l'en-tête, comme sur la page Analyse.

## [3.4.4] — 2026-12-12

### Ajouté
- **Écritures : le trombone propose aussi les fiches de salaire** qu'aucune
  écriture ne paie encore, mêlées aux pièces libres et classées de même (le
  plus proche en montant net d'abord). En choisir une la lie à l'écriture,
  comme depuis la fiche, et lui donne la date de paiement si elle n'en avait
  pas.

### Modifié
- Le menu du trombone montre toutes les entrées du bon sens, et non plus les
  dix premières : il défile. Une case **« Somme exacte »**, cochée d'office,
  n'y laisse que celles au montant de l'écriture ; décochée, tout réapparaît.

## [3.4.3] — 2026-12-12

### Ajouté
- **Pièces comptables en monnaie étrangère** : une pièce se saisit en CHF, EUR,
  USD, CAD ou GBP. Pour une devise, l'équivalent en CHF est facultatif (« à
  préciser »), peut être saisi en marquant la pièce payée (« Payé en CHF »), et
  prend toujours le montant de l'écriture bancaire au rapprochement. Les listes,
  la fiche, le tableau de bord et l'archive annuelle (colonnes « Devise » et
  « Montant devise ») montrent le montant d'origine et son équivalent.
- **Rattacher une pièce depuis la liste des écritures** : dans la colonne
  « Pièce », le trombone ouvre désormais la liste des pièces pas encore
  rattachées (du même sens, les plus proches en montant puis en date) et en
  rattache une d'un clic ; la création d'une nouvelle pièce passe sur une icône
  « + ».
- **Filtre sur la colonne « Axes » des fiches de salaire** (dont « Sans axe »).

### Modifié
- **Filtre « Catégorie » des écritures** : la mention « (et sous-catégories) »
  ne s'ajoute plus aux catégories parentes, qui rendait le menu illisible.
- **Boutons de ligne des écritures** : le trombone et le « + » de la colonne
  « Pièce », et le « + » de la colonne « Catégorie », ont la même ombre et le
  même survol que le crayon et le « + » de la colonne « Axe ». Comme eux, ils
  n'apparaissent qu'au survol de leur cellule.

### Corrigé
- **Incohérences : la case « tout cocher » ne faisait rien** dans toutes les
  sections sauf « Lieux d'événements » (doublons exacts et potentiels,
  annuaire, dates, régions, taxonomie) : son script n'était chargé qu'avec
  cette dernière section.
- **Base de démonstration** : les pièces de dépense y étaient enregistrées en
  positif, donc lues comme des recettes, et des quittances étaient rapprochées
  de débits. Les montants suivent désormais le sens de la pièce, et chaque
  pièce se rapproche d'une écriture de son sens.
- **Écritures filtrées par sens** : le filtre crédit/débit et la direction du
  tri partageaient le paramètre d'URL `sens`. Chaque page filtrée inscrivait un
  avertissement « Array to string conversion » au journal d'erreurs, et cliquer
  un en-tête de tri faisait perdre le filtre. La direction du tri s'appelle
  désormais `ordre`, et un filtre mémorisé n'accepte plus qu'une valeur simple.

## [3.4.2] — 2026-11-14

### Modifié
- **Présentation de Lasso** : l'introduction du README et de `CLAUDE.md`
  décrit désormais une gestion administrative en modules (carnet d'adresses,
  salaires, comptabilité, facturation, événements, booking, recherche de
  fonds), et non plus un simple outil de fiches de salaire.

## [3.4.1] — 2026-11-14

### Modifié
- **Écritures d'un exercice clôturé en lecture seule dans la liste** : plus de
  case à cocher, de crayon, de « + » de catégorie ni de choix d'axe sur une
  écriture que la base refuserait de modifier — un cadenas prend la place de
  la case. Joindre une pièce reste possible.
- **Liste des écritures sans colonnes cachées** : entre 700 et environ
  1 080 px de large, le tableau défilait dans son cadre et masquait ses
  dernières colonnes (Catégorie, Axe, Pièce), jusque dans une fenêtre de
  1 400 px. Il passe désormais en cartes sous 1 080 px, et resserre ses
  colonnes de texte juste au-dessus.
- **Lignes de prestation d'une fiche de salaire lisibles** : dans une carte
  étroite, la ligne passe à la ligne au lieu de tronquer ses menus
  (« He… », « S… ») ; le champ quantité affiche son indication en entier.
- Les routes des structures (liste, carte, fiche, statut, fusion) quittent
  `lib/routes_facturation.php` pour `lib/routes_carnet.php` : elles
  appartiennent au carnet d'adresses.
- Les 39 fichiers de tests partagent une seule fonction `check()`
  (`tests/_outils.php`) au lieu de 39 copies divergentes.
- `CLAUDE.md` allégé d'un tiers : les règles restent, les récits passent dans
  `docs/DECISIONS.md` (§ Dépendances et modules). Commentaires citant des
  fonctions disparues corrigés.

### Corrigé
- **Champs sans nom accessible** : 15 champs sur 9 écrans (lignes de facture
  et de prestation, dates de paiement, écriture liée, année, pays, ciblage…)
  n'étaient annoncés par un lecteur d'écran que comme « zone de texte ». Ils
  ont un nom, et le test du navigateur refuse désormais tout champ visible qui
  n'en a pas.

## [3.4.0] — 2026-11-14

### Ajouté
- **Validation en deux étapes** (facultative, activée par chacun depuis « Mon
  compte ») : un code à six chiffres d'une application d'authentification
  (Google Authenticator, Aegis, 1Password…) est demandé après le mot de passe.
  QR code à scanner (ou clé à saisir, ou lien `otpauth://`), confirmation par un premier code, dix codes
  de secours à usage unique montrés une seule fois. Un code ne se rejoue pas,
  les codes faux comptent dans l'anti-force-brute de la connexion, et « mot de
  passe oublié » ne retire pas la validation. Un administrateur peut la
  réinitialiser pour un compte qui a perdu son téléphone (geste journalisé).
  Le secret est chiffré en base, les codes de secours n'y sont qu'en empreinte.

### Modifié
- **Cartes empilées toujours espacées** : deux cartes qui se suivent dans une
  page s'écartent d'elles-mêmes (24 px), au lieu de dépendre d'une classe
  posée à la main sur chaque écran. Les pages qui l'avaient passent de 22 à
  24 px ; celles qui l'oubliaient (« Mon compte ») ne collent plus leurs cartes.

## [3.3.1] — 2026-11-14

### Modifié
- **Feuille de style plus facile à entretenir** (aucun changement visible
  voulu, vérifié en comparant les styles calculés de 69 pages, sur ordinateur,
  tablette et téléphone, en clair et en sombre) :
  - le thème sombre n'est plus écrit deux fois : chaque couleur porte ses deux
    valeurs (`light-dark()`, Safari ≥ 17.5, Chrome ≥ 123) ;
  - les règles sont rangées par domaine : fenêtres, historique, tableau de
    bord, recherche, comptes, carte des lieux, campagnes et facturation ont
    leur fichier (`assets/css/`, vingt-quatre fichiers) ;
  - une échelle d'espacements (`--esp-*`), des calques nommés (`--z-*`) et
    sept points de rupture, tenus par `tests/css_test.php` ;
  - l'anneau de focus des champs est une seule règle ;
  - arrondis, ombre de panneau et voile ont leur jeton ; `:not()` enchaînés,
    `:has()`, sélecteurs profonds et volume des commentaires sont plafonnés ;
  - `scripts/releve_styles.php` relève et compare les styles calculés de
    toutes les pages, pour vérifier qu'un rangement ne change rien ;
  - les commentaires énoncent la règle, l'historique est passé dans
    `docs/DECISIONS.md`.
- **Un seul voile derrière ce qui s'ouvre par-dessus la page** : la fenêtre,
  l'aperçu d'impression et le tiroir du téléphone avaient chacun le leur
  (opacité de 35 à 50 %) ; ils prennent le même.
- **Valeurs voisines rapprochées** : un élément inactif (structure, ligne,
  compte archivé) a partout la même transparence, un bouton ou un champ
  désactivé aussi ; les petits arrondis des menus de filtre, les durées
  d'animation et l'ombre des menus flottants s'alignent sur une seule
  valeur. Les écarts sont de l'ordre du pixel.
- **Points de rupture regroupés** : quelques réglages changent de seuil de
  quelques dizaines de pixels (768 → 800, 760/720/640 → 700, 1360 → 1401).

### Sécurité
- **Exports CSV protégés contre l'injection de formules** (écritures, SUISA,
  index de l'archive des pièces) : une cellule qui commence par `=`, `+`, `-`
  ou `@` n'est plus lue comme une formule par le tableur. Le texte d'un
  virement importé, choisi par le payeur, pouvait sinon y placer un lien
  piégé. Montants et numéros de téléphone sortent inchangés.

### Corrigé
- **Thème sombre choisi dans Apparence** : dix teintes (personnes, documents,
  événements, état réglé) gardaient leur valeur claire.
- **Bouton discret survolé en thème sombre** : il prenait le fond bleu d'un
  bouton principal.
- **Contrôles natifs en thème sombre** (cases à cocher, barres de défilement) :
  ils suivent désormais le thème.
- **Bouton de choix multiple** (filtres de colonne, projets d'un modèle) : son
  texte prend la couleur d'encre des autres champs, et non plus le gris de
  son libellé.

## [3.3.0] — 2026-11-12

### Modifié
- **Les n° AVS sont chiffrés dans la base**, comme les mots de passe d'envoi
  (`lib/secrets.php`) : ceux des employés et la copie figée sur chaque fiche
  de salaire (la valeur ne change pas, seule sa forme stockée). Une copie de la
  base est posée avant la conversion (« Avant le chiffrement des n° AVS »).
  Une sauvegarde **protégée par une phrase secrète** emporte désormais la clé :
  restaurée sur un autre serveur, tout reste lisible. Sans phrase, la clé
  reste hors de l'archive : restaurée ailleurs, les n° AVS sont à ressaisir.
- **Sur téléphone, toutes les actions de la page sont en haut** : le menu « … »
  rejoint la barre supérieure, à droite de l'action mise en évidence.
- **« … » range enfin les actions secondaires sur téléphone** : l'export pour
  certificats de salaire (`?p=fiches`), l'écriture manuelle
  (`?p=compta_ecritures`) restaient dehors, prises pour l'action principale
  une fois celle-ci montée dans la barre. L'« Aperçu » des comptes annuels
  (`?p=compta_bilan`) y passe aussi, sur ordinateur comme sur téléphone.
- **Campagne de démarchage sur téléphone** (`?p=booking_campagne`) : « Modifier »
  n'y est plus que l'icône du crayon, comme les autres boutons d'en-tête.
- **Comptes annuels** (`?p=compta_bilan`) : le bouton « Aperçu » quitte la
  barre des filtres pour rejoindre les actions de la page, à droite du titre,
  comme sur l'analyse.
- **« Suivi » devient « Envois groupés »** (`?p=mailing`), dans le rail, le
  titre et l'onglet du navigateur. Le bouton « Nouvel envoi groupé » rejoint
  les actions de la page, à droite du titre, au lieu d'une ligne à lui sous
  le bandeau.
- **Paramètres → E-mails réunit tous les réglages d'envoi** : l'ancienne page
  « E-mails booking » (`?p=emails_booking`) y est fondue, et le menu perd une
  entrée. Trois cartes, chacune avec une phrase d'explication : « Boîte
  d'envois internes » (fiches, factures, feuilles de route, mots de passe
  oubliés), « Boîtes d'envois externes » (ex-« Boîtes d'expédition »), visible
  seulement avec l'accès au booking, et « Débit d'envoi », seulement avec
  l'accès aux envois groupés — le serveur refuse aussi l'enregistrement sans
  ces droits.
- **Pièce justificative** (`?p=piece`) : le bouton « Pas encore payée »
  disparaît, il faisait doublon avec « Modifier ». Vider la date de paiement
  dans la fenêtre de modification défait désormais aussi le lien avec
  l'écriture, comme le faisait le bouton.
- **Le crayon d'une section modifiable** (`.edit-toggle-btn`) est câblé une
  fois pour toutes dans `assets/app.js` au lieu du script d'une seule vue.
- Après un ajout sans rechargement (`data-ajout`), le champ de recherche se
  vide vraiment : il gardait le choix précédent, et un second envoi reliait la
  même chose.

- **Une fiche payée ne se supprime plus, même par une requête directe** : la
  règle tenait jusqu'ici à l'absence du bouton. Le serveur refuse désormais la
  suppression d'une fiche qui porte une date de paiement, et le dit.
- **Téléphone (375 px)** : plus aucune page ne déborde de l'écran — le
  paiement d'une fiche, les employés d'un événement, les cellules d'une
  structure (une longue adresse web passe à la ligne), les envois groupés, et
  les grilles de formulaire qui s'élargissaient à leur plus long contenu.
- **La page des écritures s'allège** (`?p=compta_ecritures`) : le tableau perd
  les blancs entre ses cellules et son script passe dans un fichier que le
  navigateur garde en cache — un quart de poids en moins.
- **Les scripts quittent les vues** : celui du gabarit de toutes les pages,
  des écritures, d'un événement et de la fenêtre « Contacter » sont désormais
  des fichiers `assets/*.js`, mis en cache ; la vue ne leur passe plus que ses
  données, en JSON.
- **Les sauvegardes ont leur page** (Paramètres → Données → Sauvegardes,
  administrateurs) : quatre cartes rangées par objet — d'abord la sauvegarde :
  « Télécharger une sauvegarde » (avec la case « Chiffrer », juste sous la
  description), « Rappel de sauvegarde » (date du dernier téléchargement, et
  le délai du rappel sur une ligne quand la place le permet) et « Restaurer
  une sauvegarde », dont l'avertissement tient en trois points ; ensuite
  « Copies sur le serveur ». La sauvegarde complète n'est plus un type de données
  d'Exporter, ni sa restauration un type d'Importer : les deux pages ne gardent
  que des données. Le rappel du tableau de bord y mène, et le bouton
  « Restaurer la sauvegarde » est rouge — il ne l'était pas, faute de la bonne
  classe.
- **Exporter : le bouton de téléchargement monte sur la ligne du choix**, à
  droite du type de données et de l'année, pour tous les types — il passe
  dessous quand la place manque.
- **Les migrations sont découpées** : `lib/db/migrations.php` (3 600 lignes)
  ne garde que leur ordonnancement, les `migration_N()` vivent par tranches de
  vingt-cinq dans `lib/db/migrations/`, déplacées telles quelles.
- **Accessibilité** : un lien « Aller au contenu », visible au clavier, saute le
  rail ; le tableau de bord et la recherche ont un titre de page pour les
  lecteurs d'écran.
- **Téléphone : plus aucun tableau ne défile de biais.** Dix passent en
  cartes — les projets, les lignes du décompte, l'analyse par axe, les lignes
  d'une facture, les copies du serveur, les cotisations, les campagnes d'une
  structure, les factures et les employés d'un événement (encore éditables
  en carte), et les fiches d'un employé, qui reprennent la carte de la liste
  des fiches. Chaque carte porte son intitulé, puis ses chiffres avec leur
  libellé (« Confirmés », « Taux 2026 », « Recettes », « Qté »…) ; le total
  devient une carte de plus. Ils restent des tableaux dès que la place le
  permet — et une carte étroite sur ordinateur (factures liées, campagnes
  d'une structure) passe en cartes elle aussi.
- **Tableau de bord** : dans « Salaires à verser », « Factures émises » et
  « Pièces à payer », la date passe sous le nom au lieu de lui prendre une
  colonne — le nom de l'employé ou de la structure ne se coupe plus en
  « Joaq… ». Les boutons « Déposer une pièce » et « Créer » portent leur
  libellé (une icône seule sur téléphone).
- **Le titre de l'onglet du navigateur** suit une seule règle, déduite du
  menu : « Module — Onglet » (« Salaires — Fiches »), « Paramètres —
  Section ». « Mailing » disparaît des derniers titres qui le portaient.
- **La feuille de style est découpée** en seize fichiers par domaine
  (`assets/css/`), chargés dans l'ordre de l'ancien `app.css` ; aucune règle
  ne change.
- **Une sélection ne survit plus à la session** : les lignes cochées d'une
  liste étaient retrouvées après une déconnexion et une reconnexion dans le
  même onglet — par le même compte ou un autre —, prêtes pour une action
  groupée. La page de connexion les efface.

### Ajouté
- **Test du JavaScript dans un vrai navigateur** (`tests/navigateur_test.php`) :
  un Chrome sans fenêtre parcourt l'application en suivant ses liens, ouvre
  menus et crayons, tape dans les recherches, et relève toute erreur
  JavaScript, de console ou de CSP. Sans dépendance : le protocole de Chrome
  est piloté depuis PHP.
- **Copies sur le serveur** (Paramètres → Sauvegardes) : la liste
  des copies de la base que l'application garde à côté d'elle — date, motif
  (« Avant une mise à jour », « Clôture 2025 », « Sauvegarde manuelle »…) et
  taille, le nom du fichier au survol —, un bouton « Créer une copie » pour
  en forcer une, et, au crayon, la suppression d'une copie.
- **Restaurer une copie du serveur** : un bouton rouge sur chaque copie,
  comme celui de la restauration d'une archive. La base actuelle devient
  d'abord une copie de plus, puis l'on est déconnecté ; les fichiers déposés
  ne changent pas. Quand la copie la plus récente est celle qu'une
  restauration vient de poser, le bouton s'intitule « Annuler la
  restauration ».
- **Mots de passe des boîtes d'envoi chiffrés en base** : ils n'étaient
  enregistrés qu'en clair, et passaient donc dans chaque sauvegarde. Ils sont
  désormais chiffrés avec une clé qui reste sur le serveur, à côté de la base
  (ou fixée dans `lib/config.local.php`) ; les mots de passe existants sont
  convertis à la mise à jour. Une sauvegarde restaurée sur un autre serveur les
  rend illisibles : Paramètres → E-mails affiche « mot de passe à ressaisir ».
- **Chiffrer la sauvegarde** (Paramètres → Sauvegardes) : une case sous la
  description ; cochée, elle demande une phrase secrète, saisie deux fois, qui
  chiffre l'archive ZIP en AES-256 et n'est conservée nulle part. La restauration la demande ; à la main, l'archive s'ouvre avec
  7-Zip ou Keka. Le téléchargement de la sauvegarde passe par un formulaire
  au lieu d'un lien.
- **Nouvelle personne** (`?p=personnes`) : un bouton crée une personne seule,
  sans structure, depuis sa fiche en mode création — nom, prénom ou adresse
  électronique requis.
- **Rattachements d'une personne modifiables** (`?p=personne`) : le crayon de
  la carte « Rattachements » permet de lier une structure (avec un rôle
  facultatif) ou d'en délier une. Délier retire le lien seulement, jamais la
  personne.
- **Nouvel employé à partir d'une personne existante** (`?p=employe_form`) :
  un champ « Personne existante » cherche dans l'annuaire les personnes qui
  n'ont pas encore d'emploi. La choisir préremplit l'identité, et l'emploi se
  rattache à elle au lieu de créer un doublon. Ce qu'on corrige dans le
  formulaire l'est sur sa fiche.
- **Sauvegarde** (`?p=sauvegardes`) : la page affiche la date de la dernière
  sauvegarde téléchargée, et les administrateurs y règlent le délai du rappel
  du tableau de bord (1 à 365 jours, 30 par défaut — la constante
  `SAUVEGARDE_RAPPEL_JOURS` n'est plus que la valeur par défaut).
- **Exporter pour certificats de salaire** (`?p=fiches`, menu « … ») : mène à
  `?p=export` avec ce type de données déjà choisi. L'export accepte désormais un
  lien direct, `?p=export&type=certificats&annee=2025` — le type et l'année
  n'y sont repris que s'ils existent.
- **Clôture d'exercice** (`?p=compta_bilan`, administrateurs) : « Clôturer
  2025 » verrouille les écritures de l'année et des précédentes — montant,
  date, compte, catégorie, axe, ventilations, ajout et suppression. Le verrou
  est tenu par la base elle-même (déclencheurs SQLite), donc aucun chemin ne
  le contourne ; l'import et le lettrage automatique écartent d'eux-mêmes les
  années closes. Une sauvegarde précède la clôture. Seule la dernière année
  close peut être rouverte.
- **Erreurs du serveur dans le journal** (Paramètres → Application → Journal,
  administrateurs) : une page qui plante ou avertit en production y laisse le
  message, le fichier et la ligne, la page et le compte — elle n'était visible
  que dans le journal d'erreurs de PHP, que personne ne lit sur un hébergement
  mutualisé. La même erreur répétée reste une ligne dont le compteur monte. Le
  tableau de bord signale aux administrateurs les erreurs pas encore vues ;
  « Marquer comme vues » le fait taire jusqu'à la suivante. Jamais la pile
  d'appels, qui porte les valeurs traitées.
- **Journal d'activité** (Paramètres → Application → Journal,
  administrateurs) : chaque enregistrement, suppression ou envoi, avec le
  compte, la date, la cible et l'issue (fait ou refusé). Relevé une fois pour
  toutes par le dispatcher, il couvre toute l'application ; il ne garde jamais
  ce qui a été saisi (mots de passe, salaires, n° AVS). Conservé cinq ans.
- **Test de toutes les pages** (`tests/pages_test.php`) : un serveur intégré
  sur une base de démonstration neuve ouvre chaque route GET, ses tris et sa
  recherche, connecté en administrateur. Il envoie aussi **chaque formulaire**
  des pages rendues (plus de 160, suppressions en dernier), vérifie que la file
  des envois groupés part aux bonnes adresses, puis **injecte une balise** dans
  chaque colonne de texte libre de la base et rouvre toutes les pages : une
  donnée affichée sans échappement le fait échouer.

### Corrigé
- **Sur téléphone, les liens du menu ne répondaient pas toujours** : avec le
  rail réduit sur l'ordinateur (réglage gardé par le navigateur), toucher un
  module qui a des pages ouvrait un panneau invisible au lieu de naviguer.
- **« Ventilation chargesCharges »** dans le menu « … » de l'analyse sur
  téléphone : le libellé court et le libellé long s'y affichaient côte à côte.
- **Les heures avaient une heure de retard** (deux en été). Deux causes : un
  serveur dont PHP est réglé en UTC — le fuseau est désormais fixé par
  l'application (`APP_FUSEAU`, `Europe/Zurich` par défaut) —, et les
  horodatages écrits par la base, toujours en UTC, que l'affichage prenait
  pour de l'heure locale (création d'un envoi groupé, d'une structure, d'un
  compte, date d'un import, d'envoi d'une facture, journal). La base est
  désormais en UTC d'un bout à l'autre, et l'affichage convertit.
- **Une bande pleine largeur barrait les pages de paramètres** à hauteur
  fixe, par-dessus le contenu (le tableau des copies, par exemple) : le filet
  sous l'en-tête de page se positionnait par rapport à la fenêtre depuis que
  cet en-tête ne défile plus avec un conteneur. Il est retiré ; l'espace sous
  l'en-tête demeure.
- **Les envois groupés étaient cassés depuis la refonte des personnes** :
  « Envoyer » tombait en erreur (une colonne disparue), et la file d'attente,
  quand elle tournait, envoyait à l'adresse de la STRUCTURE au lieu de celle
  du contact choisi. Trouvé par l'envoi des formulaires du test des pages.
- **Supprimer un axe analytique utilisé** (par une fiche, une facture ou un
  projet) tombait en erreur : la suppression est refusée avec un message, qui
  propose de désactiver l'axe.
- Trois pages tombaient en erreur, trouvées par ce test : le recalcul des
  fiches, la recherche et le tri par employé de la liste des fiches (une
  colonne d'identité restée sur `employes`), le tri des factures par date de
  paiement et celui des événements par statut SUISA.

## [3.2.6] — 2026-11-11

### Modifié
- **`lib/booking.php` est découpé** comme l'avait été `lib/helpers.php` :
  campagnes, mailing et import CSV vivent dans `lib/booking/`, chargés par lui
  seul (3 378 → 1 251 lignes). Déplacement de blocs entiers, sans changer une
  ligne de code : quinze pages rendues avant et après sont identiques à l'octet.
- **Plus aucun `!important` dans la feuille de style**, hors `[hidden]` : chaque
  règle qui en portait répète désormais la spécificité qu'elle doit battre.
  Styles calculés identiques sur 27 pages, à deux largeurs.
- **`docs/UI.md` s'ouvre sur la liste de vérification** avant livraison, suivie
  d'un tableau « je veux… → section ».

### Ajouté
- **Le JavaScript est vérifié par la suite de tests** (`tests/javascript_test.php`) :
  `assets/*.js` et les 65 blocs `<script>` des vues sont compilés par un vrai
  moteur, et `alert()` est refusé. Jusqu'ici, une faute de syntaxe ne se voyait
  qu'à l'usage, sur l'écran concerné.
- `tests/css_test.php` (un seul `!important`, couleurs en dur plafonnées) et
  `tests/decoupage_test.php` (les sous-fichiers de `lib/helpers/` et
  `lib/booking/` ne se chargent que par leur porte).

## [3.2.5] — 2026-11-11

### Sécurité
- **Les scripts de maintenance ne sont plus joignables depuis le web.**
  `scripts/` et `vendor/` ont leur `.htaccess` « Require all denied », et chaque
  script refuse de tourner hors ligne de commande. Sous PHP-CGI, la chaîne de
  requête peut devenir la liste des arguments d'un script :
  `…/scripts/doublons.php?--appliquer` aurait fusionné les structures de la
  vraie base.

### Modifié
- **La mise à jour en un clic se fait en tout ou rien.** Chaque fichier
  remplacé est d'abord copié de côté. Si l'installation échoue en route, le
  code est remis dans son état d'avant, au lieu de rester un mélange de deux
  versions.
- **La mise à jour supprime les fichiers retirés du dépôt.** Avant, une
  ancienne route ou un script supprimé en amont restait sur le serveur.
- **La sauvegarde faite avant une mise à jour est fiable.** Elle passait par
  une copie du fichier, qui peut manquer des données encore dans le journal
  de la base. Si cette sauvegarde échoue, la mise à jour est abandonnée.
- **Le canal par défaut est « stable »** : une installation qu'on n'a jamais
  réglée ne suit plus la branche de développement.
- **Seules les 10 copies automatiques les plus récentes sont gardées**
  (`SAUVEGARDES_AUTO_MAX`). Les `.sqlite.bak` faits avant une mise à jour, un
  import ou une fusion s'accumulaient sans limite, chacun avec toute la base.

### Ajouté
- **Rappel de sauvegarde sur le tableau de bord**, pour les administrateurs,
  quand aucune sauvegarde complète n'a été téléchargée depuis plus de 30 jours.
  C'est la seule copie des données qui quitte le serveur.
- **Les écritures se lisent en cartes sur téléphone**, avec le panneau de
  filtres des autres listes, au lieu d'un tableau à faire défiler de côté.

### Corrigé
- **Rail replié : le panneau d'un module s'ouvrait trop bas au survol**
  (il était juste au clic). Le survol passait l'événement à la fonction de
  placement, qui le prenait pour un décalage en pixels.
- **Les erreurs ne s'affichent plus dans une boîte d'alerte du navigateur** :
  ventilation suggérée, fusion de structures, étiquettes et modification d'une
  cellule utilisent le message flottant des autres écrans.
- **L'onglet du navigateur porte le même titre que la page** sur douze écrans
  (« Comptabilité — Écritures », « Facturation — Factures »…).
- **Accessibilité** : les cases à cocher des listes, les champs des actions
  groupées et les champs d'étiquette ont un nom lisible par un lecteur d'écran ;
  les noms tronqués du tableau de bord se lisent en entier au survol.
- **La page des écritures pèse un cinquième de moins** : le menu « Joindre une
  pièce » n'est plus recopié dans chaque ligne, il est posé au clic.
- **Le message de la sauvegarde complète** (`?p=export`) est plus court et
  rangé en liste : ce qu'elle contient, ce qui n'y est pas, pourquoi la garder
  confidentielle. L'avertissement de confidentialité s'affiche aussi quand le
  serveur ne produit que la base seule.

## [3.2.4] — 2026-11-11

### Modifié
- **Les catégories d'un entonnoir se replient** (`?p=structures`,
  `?p=compta_ecritures`). Une catégorie qui en contient d'autres porte le
  chevron des onglets dépliables du rail, et ses sous-catégories sont repliées
  d'office : l'entonnoir des structures passe de dix lignes à quatre, et on
  voit ses quatre familles d'un coup d'œil au lieu de faire défiler une liste
  où rien ne distinguait un parent de ses enfants. Une branche qui contient une
  case déjà cochée reste ouverte — un filtre actif qu'on ne voit pas est un
  filtre qu'on ne pense pas à retirer. Sans JavaScript, la liste reste entière.
- **Les sous-éléments se déplient en glissant**, dans l'entonnoir comme dans le
  rail de gauche, où ils paraissaient jusqu'ici d'un bloc. En rail réduit, le
  panneau d'un module près du bas de la fenêtre remonte **pendant** qu'il
  grandit, et non plus d'un coup une fois les sous-pages arrivées : déplier un
  onglet y faisait deux mouvements à la suite là où il n'y a qu'un geste.

## [3.2.3] — 2026-11-09

### Modifié
- **Le pied du rail replié** : la pastille du compte, et tout en bas le seul
  logo Lasso, un peu agrandi — les mots « Lasso » et le numéro de version ne
  tiennent pas dans 68px. Le logo porte désormais le texte lui-même (son `alt`
  dit « Lasso » et la version), et ce sont les mots à côté qui sont masqués aux
  lecteurs d'écran : le dernier élément du rail replié se nomme donc tout seul,
  sans que l'annonce soit doublée en rail déplié. L'écran de connexion, qui
  réutilise ce crédit mais n'a pas de rail, garde le sien en entier.

## [3.2.2] — 2026-11-09

### Corrigé
- **Le logo du rail déplié occupe enfin la largeur qu'il a.** Il restait
  plafonné à 82px, mesure héritée du rail étroit d'avant la refonte : dans
  248px, il s'affichait trois fois plus petit que sa place, perdu au milieu de
  la colonne. Le plafond est retiré plutôt que relevé — c'est le rail qui borne
  le logo, et un nombre en dur se serait désaccordé au prochain changement de
  largeur. Le logo s'aligne maintenant sur le champ de recherche en dessous.

## [3.2.1] — 2026-11-09

### Modifié
- **Le logo du rail suit l'état du rail** : le logo large quand il est déplié —
  il a la place d'une signature —, la version réduite une fois replié, où 68px
  de large n'en laisseraient lire qu'un trait. Les deux tiennent dans 44px de
  haut, la mesure du rail : la version réduite y gagne un cran de moins qu'avant
  (44 au lieu de 52), où elle dépassait tout ce qui l'entoure. Sans version
  réduite configurée, le logo large reste dans le rail replié, et la page ne
  s'alourdit d'aucune image.

## [3.2.0] — 2026-11-09

Une refonte de l'interface, en une dizaine de passes. Rien ne change au calcul
d'une fiche, à la comptabilité ni aux données : ce sont les écrans qui bougent.

### Modifié
- **Le rail de navigation porte TOUT** : le module, ses pages, et les
  sous-pages de la page ouverte. Les deux rangées d'onglets qui doublaient
  cette navigation en tête de page — celle des modules et celle des sections
  des Paramètres — ont disparu : le rail les disait déjà, à deux centimètres à
  gauche. Sur téléphone, le tiroir déplie exactement le même volet, les
  Paramètres et leurs trois niveaux compris.
  Le tableau de bord ouvre le rail, les Paramètres le ferment, tous deux en
  **gris** : ni l'un ni l'autre n'est un module, l'un les regarde tous, l'autre
  les règle.
  ⚠️ **Un onglet qui porte des sous-pages se déplie au clic** au lieu d'ouvrir
  sa première sous-page : cliquer « Plan comptable » montre ses trois écrans,
  il ne saute plus sur « Produits et charges ». Un petit chevron l'annonce.
- **Le rail se replie** sur un chevron posé sur son bord droit : il ne reste
  que les vignettes des modules, et survoler l'une d'elles ouvre un panneau
  avec le nom du module et ses pages. Au clic, le panneau reste — c'est la
  seule façon d'y arriver au doigt. La loupe rouvre le rail et donne le curseur
  au champ plutôt que de chercher à vide. Le choix est retenu **par
  navigateur** : c'est un réglage de poste de travail, pas une préférence du
  compte.
- **La vue deux colonnes gagne cinq écrans** : personnes, employés, fiches de
  salaire, factures et événements l'offrent désormais comme les structures — la
  liste en colonne étroite à gauche, la fiche choisie à droite, à partir de
  1100px de large. La fiche affichée est la VRAIE fiche, le même fichier que la
  page pleine : les deux ne peuvent pas diverger.
- **Trois fonds calculés de plus** — *Pois*, *Anneaux*, *Strates* — et surtout
  **leurs couleurs se choisissent** : sept combinaisons, de la principale et la
  mise en évidence (ce que faisaient les décors jusqu'ici) à l'encre, au ton
  sur ton et aux mélanges. Une bascule à pastilles les montre au lieu de les
  nommer. Aucune n'écrit de couleur : toutes recombinent des teintes déjà
  dérivées de celles de l'employeur.
- **La barre d'outils monte sur la ligne du titre** quand elle y tient — la
  recherche, les filtres et la bascule d'affichage —, et redescend sinon. La
  décision se mesure dans le navigateur plutôt qu'à un seuil de largeur : une
  fiche s'affiche aussi dans le volet droit de la vue deux colonnes, dont la
  largeur n'a rien à voir avec celle de la fenêtre.
- **Les structures rattachées à une personne** s'affichent en fiches-cartes —
  statut, ville, drapeau, catégorie, dates, étiquettes — et la carte
  « Rattachements » se range à droite de l'identité dès que la place le permet.
  C'est la même mini-fiche que la liste des structures sur téléphone et que la
  carte « Organisation » d'un événement : une structure se reconnaît d'un écran
  à l'autre.
- **Le tableau des employés d'une date se lit avant de se modifier** : nom,
  « Aucune prestation », crayon. Les champs et la corbeille n'apparaissent
  qu'en édition, comme partout ailleurs ; l'employé qu'on vient de lier s'ouvre
  tout seul.
- **Un envoi groupé se lance depuis Booking → Suivi**, par un bouton. Il avait
  son propre onglet « Nouvelle campagne » dans le rail, juste sous les
  campagnes de démarchage et leur bouton du même nom — deux entrées identiques
  pour deux choses sans rapport.
- Détails : le pied du rail tient sur une ligne (le crédit à gauche, le compte
  à droite), la pagination se pose au ras du bas de la page, et le champ
  « Chercher partout » a repris l'apparence commune des champs de recherche.

### Corrigé
- **Ouvrir le panneau « Filtres » décalait les deux volets vers le bas** sur
  tous les écrans en vue deux colonnes.
- **Un tableau dans une carte débordait de sa carte par la droite** au-delà de
  1360px de fenêtre — vu sur les employés d'un événement, où une ligne ouverte
  dépassait de 156px, bouton « Enregistrer » compris.
- **Ctrl/Cmd + clic sur un module du rail** ouvre de nouveau un onglet : les
  gestes qui déplient le rail avalaient aussi ceux-là.

### Nettoyé
- Les rangées d'onglets ne sont plus seulement masquées, elles ne sont plus
  **rendues** : c'était, sur chacune des 44 pages, un bandeau de navigation
  envoyé puis effacé par la feuille de style. Un bandeau de page sans titre —
  sur une fiche, un formulaire — ne rend plus rien du tout.
- La vue deux colonnes vivait en six exemplaires, un par écran : douze lignes
  de route et sept de balisage recopiées, dont seuls le nom de la liste et un
  mot de commentaire changeaient. Elles tiennent maintenant en trois fonctions
  partagées (`vue_liste()`, `duo_selection()`, `bascule_vue_html()`).
- Les sept décors de fond partageaient la même boîte, écrite sept fois. Une
  seule classe `.decor` la porte.
- `tests/fonds_decor_test.php` vérifie qu'un décor ou une combinaison de
  couleurs est COMPLET — sa liste, son dessin, sa règle CSS, son entrée dans
  l'écran Apparence. Il manquait un morceau, et le fond s'affichait nu, sans
  un mot.

## [3.1.1] — 2026-11-04

### Corrigé
- **La mise à jour en 3.1.0 effaçait les fiches de salaire.** ⚠️ Correctif
  critique : toute installation passée en 3.1.0 doit restaurer sa base
  d'avant la mise à jour **après** avoir installé cette version — l'ordre
  compte, le code d'abord, la base ensuite.
  La migration qui sort l'identité des employés vers la table des personnes
  recrée la table `employes` ; elle le faisait sans désactiver les clés
  étrangères, alors que `fiches.employe_id` porte un `ON DELETE CASCADE`. La
  suppression de l'ancienne table a donc emporté toutes les fiches, et avec
  elles leurs lignes de décompte, leurs postes figés et leurs liens aux
  événements. Sans aucune erreur ni avertissement : la table était simplement
  vide après la mise à jour. Les employés, les écritures comptables, les
  factures, le carnet d'adresses et les événements n'étaient pas touchés.
  Une recréation de table ne coupe pas seulement les clés étrangères qui
  **pointent** vers elle au moment du renommage — elle déclenche aussi celles
  qui en **dépendent** au moment de la suppression. Les quatre autres
  migrations qui recréent une table ont été vérifiées : aucune de leurs tables
  n'est la cible d'une cascade.

## [3.1.0] — 2026-11-04

### Ajouté
- **Les pièces comptables** (`docs/SPEC_PIECES.md`) : un cinquième onglet dans la
  comptabilité où enregistrer les justificatifs — facture reçue, ticket
  photographié, document. Une pièce se saisit **avant** tout mouvement
  bancaire : elle porte son montant, sa date et son échéance, et forme la liste
  de ce qu'il y a à payer. Elle se marque payée sans attendre l'écriture, qui
  n'arrive qu'à l'import mensuel du relevé, puis se rattache à celle-ci quand
  elle paraît. Une pièce réglée en espèces ou depuis un autre compte se classe
  sans écriture.
  **Cinq types, et c'est le type qui décide de ce qu'on demande** : facture
  reçue, ticket de carte, à rembourser, quittance, autre. Un ticket payé par la
  carte de l'association naît marqué payé ; une dépense avancée par quelqu'un
  reste à payer et nomme la personne à rembourser — un champ cherchable où les
  employés viennent en tête. Le sens du montant n'est
  demandé que pour « Autre » — une facture reçue est une dépense, une quittance
  une recette, et l'application n'a pas à le faire choisir.
  Le dépôt se fait en deux temps, et le type se choisit avant d'entrer : le
  bouton « Nouvelle pièce » et le **trombone du tableau de bord**, à côté du
  « + », ouvrent le même menu. Le formulaire commence alors par le justificatif
  — c'est ce qu'on a sous la main — et propose de **photographier la pièce
  directement dans la page**, sur ordinateur comme sur téléphone (l'image est
  réduite par le navigateur avant l'envoi) ; viennent ensuite, sur une seule
  ligne, les quatre champs qu'on lit sur le document — tiers, intitulé,
  montant, date. Tout le reste attend derrière « Plus de détails ».
  La liste des écritures gagne une colonne « Pièce » et son filtre : on y voit
  d'un coup d'œil ce qui n'a pas de justificatif, on en dépose un depuis la
  ligne, et l'icône mène au justificatif lui-même — la pièce, la facture ou la
  fiche de salaire. Les catégories qui n'en attendent jamais — frais bancaires,
  cotisations — se déclarent une fois dans le plan comptable ; l'exception
  isolée se note sur l'écriture, avec sa raison.
  Un écran propose les rapprochements évidents (même montant au centime, dates
  voisines) sans rien poser : on coche ce qui est juste. Et un bouton
  télécharge les justificatifs d'une année avec leur index, pour le
  bouclement.
  **Les quittances** : pour l'argent reçu — une vente, une caisse de
  merchandising, une cotisation —, Lasso produit un document numéroté
  (`Q-2026-001`), à une structure ou à une personne, imprimable comme les
  autres documents de l'application.
- **Un module « Carnet d'adresses »** : structures, personnes et employés, au
  même endroit. Les structures étaient partagées entre la Facturation et le
  Booking — donc à deux modules et à aucun —, et les deux autres qui s'en
  servent (Événements, Recherche de fonds) affichaient un onglet « Structures »
  que leurs comptes n'avaient pas le droit d'ouvrir. Les personnes, elles,
  vivaient dans les Paramètres faute de module qui pût les porter. Elles ont
  maintenant le leur, et les quatre modules qui s'en servent en dépendent.
  L'onglet Employés y figure aussi, mais toujours derrière le droit Salaires :
  une fiche d'employé porte son n° AVS et son taux horaire.
  Le module **« Factures » devient « Facturation »**, pour ne plus se lire comme
  les factures *reçues* que range le module Pièces comptables.
  Et les **projets** rejoignent Paramètres → Catégories, avec les pays, les
  catégories et les tags : ils étaient un onglet dans trois modules à la fois,
  alors qu'on les règle deux fois l'an. Un bandeau de module est fait pour le
  travail courant ; une rangée qui n'aurait plus qu'un seul onglet ne s'affiche
  d'ailleurs plus du tout.
- **Les personnes** (`docs/SPEC_PERSONNES.md`) : un carnet d'adresses unique, dans
  Paramètres → Application. Un contact de structure, un employé et un compte
  peuvent être la **même personne** — et le sont souvent ; ils le disent
  maintenant. Une personne peut être rattachée à **plusieurs structures**, avec
  un rôle différent dans chacune : le programmateur qui change de salle garde
  son identité et son fil. Corriger un nom ou une adresse le corrige partout.
  Un écran « Doublons probables » propose des fusions à valider une par une —
  rien n'est jamais regroupé tout seul.
  **La désinscription vaut désormais pour la personne, partout** : qui se
  désinscrit ne reçoit plus rien, même en tant que contact d'une autre
  structure.
- **Un compte de connexion se rattache à une personne de l'annuaire**
  (Paramètres → Utilisateurs). La colonne « Rattachements » de l'annuaire peut
  enfin dire « compte », et son nouveau **filtre** — contact de structure,
  employée, compte, rattachée à rien — s'en sert. L'annuaire se trie aussi par
  colonne, et nomme les structures de chacun au lieu de compter « 1 structure ».
- **Les doublons de l'annuaire s'écartent.** « Ce n'est pas un doublon » met une
  suggestion de côté — et c'est le NOM qui est écarté, pas le groupe : sans
  quoi elle reviendrait au premier import qui ajoute une fiche de plus. Ce
  qu'on a écarté reste consultable et se reprend.
- **Le justificatif se lit sur la page** (`?p=piece`). Une carte pleine largeur
  affiche la pièce — image ou PDF — assez grand pour y lire un montant et une
  date, là où il fallait jusqu'ici la télécharger, l'ouvrir ailleurs et
  revenir. « Agrandir » la rouvre dans la fenêtre d'aperçu partagée. Les
  formats qu'un navigateur ne sait pas rendre (`.docx`, HEIC) gardent leur
  simple lien de téléchargement.
- **Restaurer une sauvegarde complète depuis l'application** (Paramètres →
  Importer, type « Sauvegarde complète »). Il fallait jusqu'ici un accès FTP au
  serveur et suivre la note glissée dans l'archive — faisable, mais le jour où
  l'on restaure est le mauvais jour pour découvrir une procédure. Réservé à
  l'administration. L'archive est vérifiée **avant** que rien ne soit remplacé,
  la base actuelle part dans un `.sqlite.bak` dont le nom est affiché à la fin,
  les fichiers déposés sont ajoutés sans que le dossier soit vidé, et une
  archive ne peut écrire que dans `uploads/` et `data/fichiers/`. Les trois
  formats produits par l'export sont acceptés (`.zip`, `.tar.gz`, `.sqlite`), et
  une sauvegarde plus ancienne est mise à jour par les migrations.
- **Une base de démonstration, sans aucune donnée réelle**
  (`php scripts/base_demo.php` → `data/demo.sqlite`). Montrer l'application,
  essayer un écran ou chercher un bug demandait jusqu'ici d'ouvrir les vraies
  données — salaires, numéros AVS, adresses, contacts. La base fabriquée
  invente tout : une association, trente personnes, vingt-six structures, six
  employés et leurs fiches, un an et demi d'écritures, des pièces dans leurs
  trois états, des factures, une saison d'événements, deux campagnes de
  démarchage, des demandes de subvention. Toutes les adresses e-mail sont en
  `.test`, qui ne peut rien recevoir. Le script refuse d'écrire sur
  `database.sqlite` et d'écraser un fichier sans qu'on le lui demande ; le
  tirage est déterministe, donc deux exécutions donnent la même base. Remplace
  l'ancien `lib/seed_demo.php`, qui ne couvrait que trois employés et leurs
  fiches, n'était appelé nulle part et ne pouvait écrire que dans la base en
  cours. Voir `README.md` §8.

### Modifié
- **Le haut d'une fiche est une bande.** Lien de retour, titre et boutons
  d'action sur fond blanc d'un bord à l'autre, fermés par un filet — la même
  bande que la barre d'outils d'une liste. Sur les douze écrans de détail :
  personne, structure, employé, pièce, facture, fiche de salaire, certificat,
  événement, projet, campagne de booking, campagne et dossier de recherche de
  fonds.
- **Les droits d'un compte ne sont plus une matrice.** Onze colonnes de modules
  se chevauchaient dès qu'on n'était pas en plein écran. La liste des comptes
  n'en garde qu'un résumé — « Administration », ou le nombre de modules — et
  les droits se règlent dans le panneau d'édition, **une ligne par module**,
  avec son nom et sa description en clair. Un raccourci **« Tout mettre sur »**
  pose les onze d'un coup : aucun accès, lecture ou écriture.
- **La page des incohérences se traite une à la fois.** Elle s'appelle
  désormais `?p=incoherences` — c'est ce qu'elle est — et ne déroule plus ses
  sept vérifications bout à bout : elle s'ouvre sur un sommaire d'une page, une
  ligne par vérification avec ce qu'elle a trouvé, et chaque ligne mène à son
  écran, avec un lien de retour. On en traite une, on revient.
- **Le tableau de bord se lit plus vite.** Les en-têtes de colonnes qui ne
  disaient rien de plus que leur contenu — « Statut / Nombre », « Mois /
  Employé / Net à payer », « Campagne / Avancement » — ont disparu des cartes
  Suisa, Salaires, Booking et Recherche de fonds. Le total des salaires précise
  qu'il s'agit du **net**, l'employé porte sa pastille d'identité comme dans la
  liste des fiches, et les séparateurs de la carte « Prochains événements »
  vont de bord à bord, comme ceux de n'importe quel tableau de carte.

### Corrigé
- **La recherche unifiée tombait en erreur** pour tout compte ayant le Booking :
  elle cherchait une colonne que la refonte des personnes avait déplacée. Elle
  trouve au passage deux choses qu'elle ignorait : les **personnes** de
  l'annuaire et les **pièces comptables**.
- **Un onglet s'ouvrait sur le vide** (Envois groupés, Paramètres → Employeur).
  L'onglet actif est dessiné pour se fondre dans une surface blanche qui
  continue sous lui — sa bordure basse est transparente —, et les pages de
  liste la fournissent avec leur bloc pleine largeur, les Paramètres à
  plusieurs sections avec leur rangée de sous-onglets. Les cinq pages qui
  n'avaient ni l'un ni l'autre laissaient l'onglet donner sur le fond de page.
  Un rebord blanc se pose désormais tout seul sous la rangée quand rien d'autre
  ne vient, le trait restant où il est : sous les onglets, interrompu sous
  l'actif.
- **L'aperçu d'un justificatif s'emboîtait dans lui-même quand le fichier
  manquait** (`?p=piece`). La page ne vérifiait que le NOM du fichier en base,
  pas sa présence sur le disque — or `data/fichiers/` vit hors du dépôt, et une
  restauration, une copie du projet ou un ménage laissent des pièces dont le
  nom survit au contenu. La route de service répondait alors par une
  redirection vers la page elle-même, que le cadre d'aperçu suivait : la fiche
  entière se réaffichait dans sa propre carte « Le justificatif », avec un
  cadre dedans, et ainsi de suite. La pièce dit désormais que son fichier est
  introuvable et invite à le redéposer ; « Télécharger » et l'aperçu
  disparaissent tant qu'il manque.
- **L'import d'un relevé bancaire avait perdu son en-tête** : la page s'ouvrait
  sans le nom du module ni ses onglets, seule au milieu de rien. Elle les
  retrouve, sous l'onglet « Écritures » d'où l'on vient, et ses deux cartes
  cessent de se toucher.
- **Le dépôt d'une pièce et l'écran des rapprochements s'ouvraient sans
  en-tête** : ni le nom du module, ni ses onglets, ni rien pour dire d'où l'on
  venait. Ces deux routes manquaient dans la déclaration de l'onglet « Pièces ».
- **La carte « Salaire coordonné » touchait le tableau au-dessus d'elle**
  (Paramètres → Lignes du décompte). Elle reprend l'écart que met n'importe
  quelle autre carte posée à la suite d'un bloc.
- **Une quittance pouvait exister sans numéro.** Le numéro — `Q-2026-003`,
  d'une série annuelle sans trou — n'était posé qu'à la CRÉATION. Une pièce
  déposée sous un autre type puis corrigée en « quittance » repartait sans lui,
  et Lasso l'imprimait quand même : un document sans référence, donc
  inutilisable comme pièce comptable. La règle vaut maintenant des deux côtés,
  et une quittance **déjà numérotée ne change plus de type** — lui retirer le
  sien laisserait un numéro que plus rien ne réattribuerait. Le formulaire
  l'affiche alors en toutes lettres au lieu d'offrir un choix qu'il refuserait.
- **Le menu « Bénéficiaire » d'une quittance ou d'une note de frais cachait les
  personnes à qui n'est pas administrateur.** Les personnes appartiennent au
  carnet d'adresses depuis qu'il existe ; ce menu était resté sur l'ancien
  rattachement — le seul endroit du projet dans ce cas. Un trésorier qui a le
  carnet y voyait les structures et pas les personnes, alors qu'il les ouvre
  une par une à côté.
- **Le module « Pièces comptables » était inconfigurable.** « Déposer un
  justificatif sans voir les comptes » — sa seule raison d'être — était refusé
  en silence à l'enregistrement des droits.
- **Une date illisible rendait une pièce « payée ».** Les trois dates d'une
  pièce étaient enregistrées telles qu'elles arrivaient ; or l'état d'une pièce
  se lit sur la présence d'une date de paiement, et tout le reste compare ces
  dates entre elles. Un 30 février ou un mot à la place d'une date passaient
  sans bruit. Elles se valident désormais comme partout ailleurs dans
  l'application, format et existence du jour compris.
- **La description de la sauvegarde ne mentionnait ni le carnet d'adresses, ni
  les pièces comptables, ni la recherche de fonds** (Paramètres → Exporter), et
  rangeait encore les structures sous la facturation et les projets sous les
  événements. La liste des modules, écrite à la main, avait vieilli de trois
  chantiers. Elle se lit désormais dans la table des modules : elle ne peut plus
  diverger. Rien n'avait jamais manqué dans la sauvegarde elle-même, qui copie
  la base entière sans énumérer aucune table — ce qu'un test vérifie maintenant,
  table par table.
- **Chaque dépôt de pièce construisait l'annuaire entier pour rien.** La liste
  des bénéficiaires — trois mille personnes sur la vraie base — se chargeait à
  l'ouverture de n'importe quel formulaire, y compris les trois types qui ne
  posent pas la question et n'affichent donc pas le menu. Elle ne se charge
  plus que lorsqu'elle sert. Au passage, l'archive annuelle des justificatifs
  laissait un fichier vide dans le dossier temporaire du serveur à chaque
  export.

## [3.0.11] — 2026-10-10

### Ajouté
- **Un réglage de densité des tableaux** dans Paramètres → Apparence : *dense*,
  *normal* ou *large*. Il règle la hauteur des lignes dans toutes les listes de
  l'application — « dense » en fait tenir un quart de plus à l'écran (37 px par
  ligne au lieu de 47), « large » les aère d'autant (59 px). Seul le retrait
  vertical change : les colonnes restent alignées d'un réglage à l'autre.

### Modifié
- **Les séparateurs de mois des listes changent d'allure.** Le mois s'écrit
  grand et léger, en bas-de-casse, au-dessus d'un filet fin — à la place des
  petites capitales sur bande teintée, surmontées d'un trait gris deux fois
  plus épais que ceux qui séparent les lignes. La rangée est translucide et
  laisse voir le décor de la page, comme les cartes du tableau de bord.
  Concerne les écritures, les factures, les événements, les campagnes de
  booking et de recherche de fonds, et les fiches de salaire.
- **Les lignes de tableau ont partout le même retrait.** Trois écrans s'en
  écartaient sans raison — les écritures à la moitié du reste du site, les
  listes ordonnées (projets, postes, plan comptable, pays, catégories, règles,
  axes) au cinquième, le compte d'exploitation à la moitié. Une liste ne change
  plus de densité d'un écran à l'autre, et c'est ce qui permet au réglage
  ci-dessus de valoir pour toutes.
- **Plus de traits deux fois trop épais dans les tableaux** : celui qui annonce
  un total (fiches de salaire, comptes annuels) et celui de la ligne de
  résultat passent à l'épaisseur de tous les autres. Un pied se distingue par
  son fond et sa graisse, pas par un filet plus lourd que le reste.
- **Deux fins de tableau rentrent dans le rang.** L'analyse se fermait sur un
  trait deux fois plus épais que les autres — celui de son pied s'ajoutait à
  celui du tableau — et les règles de lettrage sur une ombre, que leur carte
  tirée bord à bord n'avait plus lieu de porter.
- **La pagination se pose contre le tableau** et porte son air elle-même, en
  haut comme en bas : l'espace était une marge, donc une bande vide entre les
  deux que le fond blanc ne couvrait pas.
- **Plus de puce au début d'une ligne qui porte une poignée.** Deux marques au
  début de la même ligne, c'en était une de trop. La puce reste sur téléphone,
  où la poignée s'efface, et le chevron d'une ligne à enfants reste partout :
  lui annonce ce qu'elle contient.
- **Les boutons d'en-tête de section retrouvent leur taille normale** — les
  « + Nouveau » du plan comptable et des salaires horaires, « Créer des axes »,
  les deux « Aperçu » et « Modifier » de l'analyse. Le petit format est réservé
  à ce qui commande UNE ligne.
- **Les listes posées seules dans une carte respirent mieux** — les pays, les
  catégories, les tags, les deux listes du plan comptable. Leur texte était
  repoussé à 26 px des bords gauche et droit contre 10 en haut et en bas : ce
  retrait sert à aligner les cellules sur le titre de la carte, et ces
  cartes-là n'en ont pas, leur titre étant posé au-dessus d'elles.
- **Le plan comptable se lit en deux cartes**, « Produits » et « Charges », leur
  titre posé au-dessus d'elles comme sur les pays, les catégories et les tags.
  Les parenthèses des titres tombent : une liste de produits n'a pas besoin
  qu'on lui précise que ce sont des recettes.
- **Les comptes bancaires prennent la même apparence** que l'autre face du plan
  comptable : un titre « Comptes bancaires » au-dessus de la carte, la liste
  dedans. L'en-tête de colonne disparaît — « Compte bancaire » au-dessus d'une
  liste de comptes bancaires ne disait rien que le titre ne dise déjà.
- **Le lettrage automatique rejoint les sous-onglets du plan comptable**, à
  côté de « Produits et charges » et « Comptes bancaires ». Une règle de
  lettrage ne vaut que par la catégorie du plan qu'elle désigne : elle n'a pas
  de sens hors de lui. La comptabilité passe à quatre onglets, et sa rangée
  tient à côté du titre jusque sur un écran étroit.
- **Le lettrage automatique n'a plus de vide sous ses sous-onglets**, ni de
  traits verticaux au bord de son tableau : la rangée de sous-onglets posait sa
  marge par-dessus le retrait du bloc de contenu, et la carte tirée bord à bord
  gardait des bordures latérales qui ne séparaient plus rien.
- **L'onglet « Plan comptable » passe tout à droite** : on y règle la machine,
  on ne s'en sert pas au quotidien. Les onglets de la comptabilité vont
  maintenant du travail courant à ce qui le rend possible.
- **L'onglet « Fiches de salaire » s'appelle « Fiches ».** Le titre du module,
  juste à sa gauche, dit déjà « Salaires » : un onglet n'a pas à répéter le
  bandeau qui le porte.
- **Toutes les tailles de texte passent par l'échelle**, et la feuille de style
  n'en écrit plus une seule en pixels. Trente-deux déclarations s'en
  écartaient : douze recopiaient un token à l'identique (11 px là où
  `--fs-small` vaut 11 px), onze réglaient les mini-cartes de téléphone à
  l'œil, neuf étaient des corps d'affichage tombés entre deux crans. L'échelle
  gagne un septième cran, `--fs-bigger` (24 px) : de 20 à 32 elle sautait de
  soixante pour cent d'un coup, le plus grand écart de la série. La règle
  manquait à la convention d'interface, qui ne la disait nulle part : elle y
  est désormais, et un test la vérifie.
- **Un seul endroit décrit la poignée et les boutons d'une ligne ordonnable.**
  Neuf vues écrivaient la poignée de glisser-déposer, huit la paire
  crayon + croix. La dérive s'y était logée : le même crayon disait
  « Modifier » sur trois écrans et « Renommer » sur trois autres, alors qu'il
  ouvre partout le mode édition de la ligne — corbeille comprise. Il dit
  « Modifier ».
- **Une seule rangée de sous-onglets.** Les Paramètres et les modules la
  rendaient chacun de leur côté à partir du même balisage ; l'une avait déjà
  oublié d'échapper l'adresse.
- **Le thème et la densité ne s'énumèrent plus qu'une fois.** Trois endroits
  listaient les mêmes valeurs — le sélecteur, le résumé au-dessus, la liste
  blanche de l'enregistrement : une quatrième valeur ajoutée à l'une d'elles
  seulement aurait été acceptée en base puis ignorée à l'affichage.
- **L'action qui monte dans la barre du téléphone** était cherchée dans trois
  emplacements réunis en un seul sélecteur, ce qui rend le premier élément de
  la *page* et non le premier emplacement de la liste : l'ordre de priorité
  écrit juste au-dessus ne s'appliquait pas. Ils sont essayés un à un.

### Corrigé
- **Plus de débordement horizontal sur téléphone.** Toute page de module
  dépassait de 2 px à 375 px de large : la barre d'outils et la pagination
  faisaient 379 px dans une fenêtre de 375. Même cause pour un défaut qu'on ne
  voyait pas : le texte d'un tableau se posait 2 px plus à droite que le titre
  et la recherche au-dessus de lui. Le téléphone avait deux gouttières, 18 px
  écrits à la main dans huit règles et 20 px calculés par une vingtaine
  d'autres ; il n'en a plus qu'une, à 20 px.
- **Plus de trait doublé à la fin d'une liste paginée** (structures,
  événements) : toutes les rangées sont dans la page et le script cache celles
  des autres pages, si bien que la dernière affichée gardait son filet et que
  celui du tableau s'y ajoutait.
- **`?p=compta_regles` : le tableau ne se prend plus pour une carte.** Il
  portait `.card` sur l'élément qui est aussi sa zone de défilement — le piège
  que la convention d'interface nomme : la marge négative de la page le tirait
  bord à bord, ses coins restaient arrondis en haut sur un bord devenu droit,
  et son filet du bas s'ajoutait à celui de la dernière rangée.
- **L'en-tête collant d'un tableau se repose au bon endroit.** Il visait une
  hauteur de bandeau écrite en dur, valable du temps où le titre et les onglets
  occupaient toujours deux lignes ; depuis qu'ils tiennent souvent sur une, il
  se posait 46 px trop bas. La hauteur est maintenant mesurée.

## [3.0.10] — 2026-10-09

### Ajouté
- **Les titres des cartes du tableau de bord mènent à leur module.** « Salaires
  à verser » ouvre les fiches, « Factures émises » les factures, « Booking » les
  structures : la carte est un aperçu, son titre en est la porte. Le titre garde
  son allure et ne se signale qu'au survol.

### Modifié
- **Les onglets d'un module se rangent à droite de son titre** sur grand écran,
  quand la place le permet : l'en-tête fait une hauteur au lieu de deux, et
  c'est autant de contenu visible sans défiler. La décision se prend sur la
  largeur réelle et non sur un seuil. Le titre gagne au passage un peu d'air
  sous lui et avant les onglets.
- **Les comptes bancaires passent sous l'onglet « Plan comptable »**, en
  sous-onglet à côté de « Produits et charges ». Les deux écrans sont la même
  matière — la liste des comptes, ici ce qu'on gagne et dépense, là où l'argent
  dort. La comptabilité, seul module trop large pour une seule rangée, y gagne
  l'onglet qui lui manquait pour tenir.
- **Les axes analytiques se rangent au glisser-déposer et s'ouvrent au crayon**,
  comme les règles de lettrage et les lignes du décompte : poignée à gauche, la
  ligne se lit, le crayon l'ouvre sur son libellé, son code, son interrupteur et
  sa suppression. Les flèches restent là sans JavaScript et sur téléphone. Leur
  ordre est celui de tous les menus qui proposent un axe, pas seulement de cet
  écran. Sur l'analyse, « Gérer les axes » devient **« Modifier »** et passe tout
  à droite, à la place qu'a ce geste partout ailleurs.
- **Les deux boutons de la barre d'une fenêtre font la même hauteur** sur
  téléphone. « Charger un modèle » était plus court de quatre pixels que la
  croix à côté de lui : son texte réduit se range maintenant dans la même
  boîte, sur deux lignes — « Charger un / modèle » —, au lieu de rapetisser le
  bouton.

### Corrigé
- **Le plan comptable se lit sans risquer d'archiver une catégorie.** Le bouton
  « Archiver » s'affichait en lecture, à portée de clic de qui parcourait la
  liste, alors qu'il retire la catégorie de tous les menus ; il rejoint le mode
  édition, comme la suppression. Le crayon, lui, disait « Renommer » alors
  qu'il ouvre toute la ligne : il dit « Modifier ».
- **La page des axes analytiques reste dans la comptabilité.** Elle perdait
  l'en-tête du module et sa rangée d'onglets, alors qu'elle vit sous l'onglet
  « Analyse » : on avait l'impression d'être sorti du module pour un réglage
  posé ailleurs. L'onglet « Analyse » s'y allume maintenant comme sur les deux
  autres écrans de l'analytique.

## [3.0.9] — 2026-10-08

### Ajouté
- **Un statut « À vérifier » pour les structures**, au centre des cinq, entre
  « Actif » et « Ne pas contacter » : il dit qu'on doute de ce qu'on a de la
  structure — une adresse qui a peut-être changé, une personne qui a peut-être
  quitté le poste — sans la retirer de la circulation. Un point d'interrogation
  ambre le signale dans la liste comme sur la fiche, l'ambre disant comme
  ailleurs un geste qui nous revient. **On continue de lui écrire**, envois
  groupés compris ; la fenêtre « Contacter » rappelle alors, avant qu'on
  choisisse le destinataire, que les coordonnées ne sont peut-être plus à jour.

### Modifié
- **Les barres de titre des fenêtres s'éclairent** du même dégradé que la barre
  supérieure du téléphone : deux surfaces sombres à texte blanc, un seul
  traitement, écrit une fois pour les deux — chacune gardant sa propre couleur,
  qui n'est pas la même en thème sombre. Le dégradé lui-même est un cran plus
  vif qu'à la 3.0.8, des deux côtés ; le blanc y garde un contraste de 6,1 au
  pire, pour 4,5 exigés.
- **La barre d'une fenêtre tient sur une ligne au téléphone.** « Fermer » s'y
  réduit à sa croix — le geste le plus connu d'une interface se passe de son
  mot — et « Charger un modèle » garde le sien, en plus petit : une icône de
  document ne dit pas qu'elle charge un modèle. Les deux traitements existaient
  déjà séparément ; ils basculent désormais à la même largeur, et le bouton
  « Fermer », que six fenêtres recopiaient à l'identique, s'écrit d'un seul
  appel — celui des aperçus de document (fiche de salaire, export SUISA,
  certificat…) compris, qui était écrit à part et restait donc libellé.

## [3.0.8] — 2026-10-08

### Modifié
- **Sur téléphone, la barre supérieure porte le nom du module et l'action de la
  page.** Le titre occupait jusqu'ici une rangée à lui seul sous la barre
  burger + logo : il la rejoint, le logo passant à sa pastille carrée pour lui
  faire place. La rangée rendue, ce sont **34 px de contenu gagnés sur chaque
  écran** une fois les marges rééquilibrées — une ligne de liste. L'action
  principale de la page (le bouton mis en évidence de la barre d'outils,
  « Nouvelle facture », « Nouvel employé »…) monte à sa droite : le geste le
  plus fréquent est au pouce,
  toujours au même endroit, et la barre d'outils rend sa place au champ de
  recherche — de 80 à 136 px sur l'écran des événements, le plus à l'étroit de
  l'application. Au-delà de 800 px rien ne change, et sans JavaScript non plus :
  le bouton reste alors dans la barre d'outils, comme avant. Les Paramètres,
  qui ne sont pas un module, se nomment eux aussi dans la barre : la liste de
  leurs écrans, jusqu'ici enfermée dans la vue des onglets, est devenue une
  fonction que le gabarit peut interroger.
- **La marge de gauche des sous-onglets des Paramètres ne saute plus** sur
  téléphone. Dès que la bande débordait et devait défiler, les pastilles se
  collaient au bord de l'écran ; elles gardent leur retrait. Le filet gris qui
  sépare les deux rangées d'onglets, lui, manquait tout court sur téléphone
  alors qu'il est là sur grand écran : il est revenu, et comme sur grand écran
  il s'interrompt sous l'onglet actif, qui s'y raccorde au contenu. Il manquait
  de la même façon sous les onglets d'un module, `?p=fiches` par exemple.
- **Le champ de recherche ne se lit plus de travers sur téléphone** : il avait
  24 px sous lui et seulement 16 au-dessus, donc paraissait collé au bandeau
  d'onglets. Les deux marges sont égales, comme elles l'ont toujours été sur
  grand écran. Les onglets, eux, étaient serrés contre la barre : ils ont
  maintenant autant d'air au-dessus d'eux qu'à leur gauche.
- **Plus de trait de couleur vive sous la barre supérieure sur téléphone.** Il
  ouvre la page sur grand écran et y dit le module ; sous une barre qui porte
  désormais le logo et le nom du module, il faisait double emploi. En échange,
  la barre elle-même s'éclaire : un léger dégradé la traverse, réchauffé d'une
  pointe de la couleur du module, là où elle était un aplat sombre d'un bord à
  l'autre de l'écran.

## [3.0.7] — 2026-10-07

### Ajouté
- **Détailler ou résumer toute la colonne « Texte » d'un coup** sur l'écran de
  lettrage : une petite icône à côté du titre de la colonne déplie les libellés
  tronqués de toutes les lignes, et les replie au clic suivant. Le détail
  ligne à ligne, au clic sur une cellule, ne change pas ; le bouton lit l'état
  réel des cellules, donc une cellule dépliée à la main ne le désynchronise pas.
- **Le bouton « Filtres » manquait sur la liste des employés en mobile.** La
  mise en cartes masque les en-têtes de colonne, et l'entonnoir actif/inactif
  partait avec eux : on ne pouvait plus voir les employés inactifs depuis un
  téléphone. Il revient derrière le même bouton que sur les structures, les
  factures et les fiches, avec le compte des filtres actifs.

### Modifié
- **L'adresse d'une liste d'employés triée dit maintenant ce qu'elle montre** :
  les liens de tri des colonnes reportent le filtre actif/inactif, comme ceux
  des fiches, des factures et des événements. Le filtre lui-même ne changeait
  pas de comportement — il est mémorisé d'une page à l'autre —, c'est l'adresse
  qui restait muette.
- **Le bouton « Filtres » des événements compte les filtres actifs.** Il était
  réimplémenté à la main au lieu de reprendre le panneau commun, et le compte
  lui manquait : panneau fermé, rien ne disait qu'on ne regardait pas tous les
  événements. Il passe sur le panneau commun — sept filtres, la vue liste sur
  téléphone comme la vue carte à toute largeur, à l'identique pour le reste.
- **Les conventions d'interface (`docs/UI.md`) disent trois choses de plus** :
  qu'une liste qui passe en mini-cartes sur téléphone doit son bouton
  « Filtres » (c'est le défaut corrigé ci-dessus, et il ne se voit pas au
  large) ; à quoi ressemble un bouton d'en-tête qui agit sur toute une colonne ;
  et que les filtres lus dans l'adresse d'une liste triée n'en sont qu'un
  reflet — c'est la session qui les porte, et un lien qui veut vraiment filtrer
  s'écrit avec `lien_liste_filtree()`. Un commentaire du code affirmait le
  contraire.

## [3.0.6] — 2026-10-07

### Ajouté
- **Un bouton « + » sur le tableau de bord**, à droite de celui qui organise les
  cartes : il déroule ce qu'on peut créer depuis l'accueil — fiche de salaire,
  facture, événement, structure, campagne de booking, recherche de fonds.
  Chaque entrée n'y figure que si son module est actif et qu'on a le droit d'y
  écrire.
- **Un champ de recherche sur les règles de lettrage.** Il cherche dans la
  phrase d'une règle — son compte, ses conditions, la catégorie qu'elle pose —
  et filtre à la frappe, sans recharger.

### Modifié
- **Les règles de lettrage se rangent au glisser-déposer**, comme toutes les
  listes ordonnées de l'application, et ne sont plus une carte chacune mais des
  lignes, comme les lignes du décompte. L'ordre d'une règle n'est pas un détail
  d'affichage — la première qui correspond l'emporte —, et on le relit mieux sur
  dix lignes que sur dix cadres. Les flèches restent là sans JavaScript et sur
  téléphone. L'interrupteur actif/inactif ne paraît qu'en édition, comme celui
  d'un projet.

### Corrigé
- **La bande vide en tête de tableau disparaît** sur les pays, les catégories et
  les tags : elle se lisait comme une première ligne sans contenu. Un tableau
  qui remplit sa carte la remplit maintenant des quatre côtés, et plus
  seulement de trois.
- **La poignée de glisser-déposer est tout à gauche de sa ligne**, partout. Deux
  listes la plaçaient en deuxième position parce qu'elles ouvrent sur une
  colonne d'interrupteur — les règles de lettrage et les lignes du décompte —,
  obligeant à la chercher d'un écran à l'autre.
- **L'interrupteur « mettre de côté » d'un projet rejoint les autres boutons de
  sa ligne**, et ne paraît plus qu'en édition. Il s'affichait en permanence et
  passait à la ligne au-dessus d'eux, ce qui épaississait chaque rangée de la
  liste pour un geste qu'on fait rarement.

## [3.0.5] — 2026-10-06

### Ajouté
- **Une règle de lettrage peut porter sur la contre-partie ou la
  communication**, et plus seulement sur le libellé. Un relevé camt.053 livre le
  nom du donneur d'ordre et le motif de paiement dans des champs à part : une
  écriture dont le libellé n'est que « 2026-10 » a bien « Séverine Gonzalez »
  pour contre-partie, et aucune règle sur le libellé ne pouvait l'attraper.
  Mêmes opérateurs que le texte — contient, commence par, est exactement.
- **Un projet peut être mis de côté** (interrupteur sur Événements → Projets).
  Il ne disparaît de nulle part — ses événements, ses campagnes et la liste des
  projets le montrent toujours —, il cesse seulement d'être **proposé par
  défaut** dans les menus de projet d'un événement et d'une campagne de
  recherche de fonds. Une case « Actifs seulement », cochée d'origine, les
  rappelle à l'écran quand on en a besoin. Un projet déjà choisi reste visible
  même mis de côté : sans quoi l'enregistrer l'aurait perdu.

### Modifié
- **Les règles de lettrage se lisent avant de se modifier.** Chaque règle tenait
  ses menus et ses champs dépliés en permanence ; elle se résume maintenant en
  une phrase — le compte, ses conditions reliées par son « et »/« ou », la
  catégorie qu'elle pose —, et le crayon ouvre le formulaire, comme partout
  ailleurs. L'interrupteur et les flèches restent à portée dans les deux états.
- **Le panneau de ventilation dit ce qu'il reste à répartir**, et plus seulement
  ce qui l'est déjà : « 1.25 / 5.00 CHF · reste 3.75 à répartir », en ambre tant
  qu'il manque quelque chose, en rouge si l'on a dépassé, en teal quand tout est
  placé. C'est le chiffre qu'on cherche en ventilant, et le calculer de tête à
  chaque ligne saisie était une peine inutile.

### Corrigé
- **Le panneau de ventilation analytique laisse voir l'axe choisi.** Le champ du
  montant prenait toute la ligne et le menu de l'axe tombait à seize pixels : on
  ne lisait plus ce qu'on venait de sélectionner, dès le deuxième axe.

## [3.0.4] — 2026-10-04

### Modifié
- **Lettrer une écriture ne recharge plus la page.** Choisir une catégorie sur
  sa ligne réécrit la seule cellule, comme le fait déjà l'axe analytique juste
  à côté. Sous un entonnoir « à lettrer », la ligne quitte la liste, puisqu'elle
  n'y répond plus. L'action groupée, elle, garde son rechargement et son bandeau
  « Annuler » : c'est là qu'on ne voit pas ce qui a changé.

## [3.0.3] — 2026-10-03

### Corrigé
- **Les deux écrans de la recherche de fonds se lisent sur téléphone.** La liste
  des campagnes y faisait défiler cinq colonnes de biais ; elle se resserre
  maintenant comme celle du démarchage — la période sort, le nom du projet
  s'efface derrière son icône, et le compte des dossiers rejoint l'avancement.
  La fiche d'une campagne, elle, relit ses dossiers **en cartes**, une par
  bailleur, comme la liste des structures d'une campagne de démarchage : montants
  étiquetés, état à droite, et l'ouverture d'une ligne pour la modifier reste
  possible, ce que six colonnes en défilement ne permettaient pas vraiment.

## [3.0.2] — 2026-10-02

### Ajouté
- **Des copies dans la fenêtre « Contacter »** : un lien discret sous le
  destinataire ouvre deux champs, Cc — lues par le destinataire — et Cci —
  invisibles pour lui. Les adresses se séparent par une virgule, un
  point-virgule ou un retour à la ligne ; ce qui n'en est pas une est écarté
  sans refuser l'envoi. Les copies sont dites dans l'historique de la structure,
  les cachées comprises, et un brouillon les garde.
- **Une adresse s'exclut depuis la liste elle-même** : un champ et un « + » en
  tête de Booking → Liste d'exclusion. C'est le geste courant — quelqu'un
  demande à ne plus rien recevoir —, et il n'avait d'autre chemin que l'écran
  d'import, qui attend un fichier ou un bloc d'adresses collées.
- **Les couleurs des modules se coupent.** Paramètres → Apparence propose
  désormais « Une couleur par module » — le comportement actuel, coché par
  défaut — ou, décoché, la couleur principale de l'employeur dans toute
  l'application. Une association dont l'identité tient à une couleur n'a pas à
  en voir six. Le rail de navigation suit alors la convention de partout
  ailleurs : gris au repos, à la couleur de l'employeur là où l'on se trouve.
- **Une note de structure dit qui l'a modifiée, et quand**, en plus de qui l'a
  écrite. Une note se reprend à plusieurs mains — une date rectifiée, un compte
  rendu complété —, et seule la première main était connue. L'auteur d'origine
  n'est jamais réécrit : c'est lui qui a vécu ce qui est raconté.

### Corrigé
- **Quatre retours en arrière ramenaient au tableau de bord** au lieu de l'écran
  d'où l'on venait : écrire à une structure ou noter un contact depuis une
  campagne de démarchage, agir en masse sur les structures d'une campagne, ou
  ouvrir l'agenda sans avoir accès au module. Des noms de routes oubliés par le
  renommage de la 3.0.0, qu'aucun test ne regardait.
- **Une note signée d'un compte sans prénom ni nom s'affichait sans auteur.**
  Il était pourtant bien enregistré : c'est l'affichage qui restait muet faute
  de nom à écrire. L'adresse e-mail en tient lieu, comme elle le fait déjà dans
  la barre latérale pour le compte connecté.
- **Sur téléphone, l'ordre des cartes du tableau de bord se change à nouveau.**
  La poignée de glisser-déposer y remplaçait les flèches, mais aucun navigateur
  mobile ne déclenche le glisser-déposer au doigt : il ne restait plus aucun
  moyen de réordonner. Les flèches reviennent dès que l'écran est étroit — dans
  les six listes qui se réordonnent, pas seulement celle-ci.

### Modifié
- **Les jauges inversent leur ambre et leur gris** — booking et recherche de
  fonds, sur une campagne, dans la liste et au tableau de bord. Ce qui reste à
  contacter ou à trouver passe en ambre, ce qui attend une réponse passe en
  gris, et le sélecteur de réponse suit. L'ambre dit un geste à faire partout
  ailleurs dans l'application : attendre la réponse d'un bailleur n'en est pas
  un, le solliciter si. L'ambre de la piste est **pâle** — en plein, la barre
  semblait remplie, soit l'inverse de ce qu'elle dit.
- **L'historique d'une structure dit juste.** Rattacher deux fois une structure
  à une campagne n'y écrit plus deux lignes ; retirer une structure en la
  décochant dans le formulaire d'une campagne y laisse désormais une trace,
  comme le fait depuis toujours la croix de la liste — côté recherche de fonds,
  ce retrait emporte le dossier entier.
- **Un axe analytique s'écrit partout de la même façon** dans un formulaire :
  « code — libellé ». En ligne de tableau, il garde son code seul, faute de
  place.
- **« Bilan à rendre » ne s'affiche plus qu'à l'approche de l'échéance**, sur
  un dossier comme au tableau de bord, avec le même délai (Paramètres →
  Valeurs et libellés → Recherche de fonds). Un dossier accordé portait
  l'étiquette dès le jour de l'accord, parfois un an à l'avance : elle ne
  disait plus rien. Hors de ce délai, l'état reste celui de l'octroi —
  « accordée », ou « accordée en partie ». Le retard, lui, s'affiche quoi
  qu'il arrive.

## [3.0.1] — 2026-10-02

### Modifié
- **La page d'import s'appelle `?p=import`**, et non plus du nom des fiches de
  salaire : cinq modules y déposent un type de données, et la page
  n'appartenait déjà plus au seul module des salaires. Comme la liste des
  structures et la recherche, elle n'est rattachée à aucun module ; chaque
  geste d'import garde sa route dans le sien.
- **La liste « ne pas contacter » devient un type d'import à part entière**,
  choisi dans le même menu que les autres. Elle apparaissait jusqu'ici en
  seconde carte sous le carnet d'adresses, ce qui la faisait prendre pour une
  étape de celui-ci : ce sont deux imports différents — l'un ajoute des
  structures, l'autre désinscrit des adresses.
- **Sur la fiche d'une structure, la carte « Campagnes » s'appelle
  « Booking »**, du nom de son module : la fiche porte aussi les campagnes de
  recherche de fonds, juste en dessous, et deux cartes nommées « Campagnes » sur
  le même écran ne disaient plus laquelle était laquelle.
- **Le statut « actif » d'une structure n'est plus une coche**, mais un point
  plein. La coche dit un geste accompli — un envoi parti, une date confirmée —,
  pas un état : une structure active n'a rien accompli, elle compte, c'est
  tout. L'en-tête de la colonne change avec elle, pour ne plus ressembler à
  l'un des états qu'il coiffe.
- **Un bilan n'entre dans le tableau de bord que lorsque son échéance
  approche** — 60 jours par défaut, réglable sur la nouvelle page
  Paramètres → Valeurs et libellés → **Recherche de fonds**. Un bilan dû dans
  huit mois n'est pas une tâche : la carte montrait toute la saison, et on
  cessait de la lire. Ce qui est en retard, lui, reste affiché quoi qu'il
  arrive — c'est là qu'il presse.
- **Les Paramètres se rangent autrement.** L'onglet « Taux » devient
  **« Valeurs et libellés »** — il ne porte pas que des pourcentages : une ligne
  de décompte y a son intitulé, et les réglages des événements y posent le terme
  qui désigne un projet dans toute l'interface. Ces réglages, justement, quittent
  leur onglet à eux pour le rejoindre.
- **Les jetons d'export ont leur page, « Synchronisation »**, sous l'onglet
  « Données » : le lien public des dates et le calendrier de l'équipe ne sont
  pas des réglages d'affichage, ce sont des portes — on vient y changer une
  serrure. Régénérer dit maintenant ce qui vient d'être cassé plutôt qu'un
  « enregistré » de politesse.
- **Le numéro de dossier d'une demande de subvention disparaît** : personne ne
  s'en servait. Le bailleur et la campagne suffisent à désigner un dossier, et
  un champ vide sur chaque ligne en disait plus long sur ce qu'on ne faisait pas
  que sur ce qu'on suit.
- **Une campagne de recherche de fonds se supprime**, depuis son écran de
  modification — à gauche d'« Enregistrer », comme une campagne de démarchage.
  La confirmation compte ce qu'elle emporte : les dossiers de la campagne, leurs
  montants, leurs dates et leurs versements. Les bailleurs, eux, ne sont pas
  touchés — ils n'appartiennent pas à une campagne.
- **Un bailleur se retire d'une campagne de recherche de fonds**, par la petite
  croix de la colonne « Campagnes de recherche de fonds » (liste des
  structures) ou par la corbeille d'une ligne ouverte au crayon (suivi d'une
  campagne) — les deux gestes du démarchage, au même endroit. La confirmation
  dit ce qu'elle emporte : le dossier entier, montants, dates, pièces demandées
  et versement.
- **La carte « Recherche de fonds » s'affiche même vide**, comme sa jumelle :
  « aucun dossier de subvention » est une réponse, alors qu'une carte absente
  laisse se demander si l'on a cherché. C'est la question qu'on vient poser sur
  la fiche d'un bailleur.

### Corrigé
- **Le champ qui ajoute une structure à une campagne de recherche de fonds
  cherche à nouveau.** Il s'affichait, mais restait muet : le ciblage des
  structures est partagé par les deux sortes de campagnes, et le script qui le
  fait chercher n'habitait que l'écran du démarchage. Il vit désormais avec le
  champ, donc partout où ce champ paraît.

## [3.0.0] — 2026-10-02

### Ajouté
- **Un module « Recherche de fonds »**, à activer dans Paramètres → Modules :
  le suivi des demandes de subvention. Cette première livraison en pose les
  fondations — les tables, l'entrée de menu, les droits — et montre la liste des
  campagnes. **On y compose maintenant une campagne** : son nom, sa période,
  le budget à trouver, le projet financé, le dossier partagé où vivent les
  pièces — et la sélection des bailleurs, avec les mêmes filtres que la liste
  des structures, puisqu'un bailleur en est une. **Et on la suit** :
  une jauge qui se compte en francs — obtenu, en attente, reste à trouver —,
  puis un dossier par bailleur, du délai le plus proche au plus lointain. Chaque
  ligne s'ouvre au crayon pour y noter le délai imposé, le montant demandé, la
  réponse reçue et la date du bilan à rendre ; l'état du dossier se déduit de
  ces dates plutôt que de se choisir. **Chaque dossier a enfin sa fiche** : tout
  ce qu'on sait de cette demande-là, ce que le bailleur exige pour déposer et
  pour le bilan — réglé une fois, valable pour tous ses dossiers — et
  l'historique des échanges avec lui, le même que sur sa fiche de structure.
  **L'argent accordé s'y suit jusqu'au compte** : le montant promis, la date
  attendue, celle où il est arrivé, et l'écriture bancaire à laquelle il
  correspond — une subvention accordée n'est acquise que versée.
  **Le tableau de bord gagne sa carte** : où en sont les campagnes de la saison,
  et quels bilans sont dus — la seconde échéance, celle qu'on oublie une fois
  l'argent encaissé. Un bailleur y est une **structure**,
  la même fiche que pour le booking et la facturation, et le projet financé un
  projet, dont l'axe analytique porte la ventilation.
  **Et le module se raccorde au reste** : un dossier accordé peut émettre sa
  **facture au bailleur**, déjà remplie de ce qu'on sait — le destinataire, le
  montant accordé, l'axe analytique du projet financé ; la **fiche d'une
  structure** montre les dossiers déposés chez elle ; et la **recherche** du
  tableau de bord trouve les campagnes, par leur nom comme par celui du projet.
  Une campagne vise enfin **deux objectifs et non un** : le minimum sans lequel
  le projet ne se fait pas, et ce qu'il faudrait pour le faire comme on le
  voudrait. La jauge se cale sur l'idéal et marque le minimum d'un repère —
  un montant unique laissait croire qu'au-dessous de la barre tout est perdu,
  et au-dessus qu'il n'y a plus rien à chercher. La liste des campagnes gagne
  au passage la **colonne « Projet »** et son **champ de recherche**, comme
  celle des campagnes de démarchage.

- **Un bouton « Formulaire de contact »** sur la fiche d'une structure et dans
  le suivi d'une campagne, dès qu'un de ses contacts porte l'adresse d'un
  formulaire. Il ouvre le site de la structure dans un onglet à lui. C'est
  souvent le seul chemin vers celles qui n'exposent aucune adresse e-mail — là
  où « Contacter » reste empêché, faute de destinataire. Le même bouton servira
  au module de recherche de fonds.

### Modifié
- ⚠️ **Toutes les adresses de l'application ont changé.** L'application avait
  grandi par couches, et ses noms avec elle : `?p=resumes` pour le tableau de
  bord, `?p=comptes` pour les utilisateurs — à une lettre de `compta_comptes`,
  les comptes bancaires —, `_delete` à côté de `_supprimer`, `facturation_liste`
  à côté de `fiches`, et `?p=campagne` qui ne disait pas de laquelle des trois
  sortes de campagnes il s'agissait. Tout est renommé d'un bloc, selon une
  convention écrite (`docs/NOMMAGE.md`) : tout en français, pluriel pour une
  liste et singulier pour une fiche, un verbe sur ce qui écrit, et le nom du
  module là où le mot nu serait ambigu. **Les signets et les liens enregistrés
  vers l'ancienne application ne fonctionnent plus** — aucune redirection n'est
  conservée, parce qu'une redirection oubliée survit des années quand une
  adresse morte se voit et se corrige.
- ⚠️ **« Spectacle » devient « projet » partout**, jusqu'au nom des tables :
  un projet n'est pas toujours un spectacle, et c'est ce que finance une
  campagne de recherche de fonds. Le terme affiché reste réglable
  (Paramètres → Événements) et se saisit désormais **au singulier ET au
  pluriel** — le français ne forme pas toujours son pluriel en ajoutant un
  « s », et la forme devinée s'était déjà trompée. Plus aucun écran n'écrit le
  mot en dur : dix-sept endroits le faisaient, y compris la recherche, la
  feuille de route et l'en-tête du CSV SUISA.

  **À faire après la mise à jour** :
  1. **Réabonner les agendas** aux liens iCal et JSON (menu « Synchroniser » de
     la liste des projets) : les anciennes adresses ne répondent plus, et un
     agenda abonné cesse de se mettre à jour **sans rien dire**. Même chose
     pour le site web qui lit l'export.
  2. **Changer l'URL dans le planificateur de tâches de l'hébergeur**
     (`?p=mailing_traiter`), sinon la file d'envoi s'arrête en silence.
  3. **Vérifier le terme** dans Paramètres → Événements : la migration reprend
     la valeur existante comme pluriel et devine le singulier.
  4. La clé `spectacle` de l'export JSON s'appelle désormais `projet` : le site
     qui la lit est à adapter.
- **La colonne « Campagnes » de la liste des structures dit desquelles il
  s'agit**, et change avec le module d'où l'on vient : « Campagnes de booking »
  partout, « Campagnes de recherche de fonds » quand on arrive par ce module —
  une structure y est un bailleur, et les campagnes de démarchage n'y
  apprendraient rien. La seconde est en lecture seule : un dossier de
  subvention porte des montants et des dates, on ne le retire pas d'une ligne
  de liste — mais le **« + »** y est, qui range un bailleur dans une campagne
  sans quitter la liste, comme pour le démarchage.
- **L'onglet des projets apparaît aussi dans Booking et dans Recherche de
  fonds** : une campagne de démarchage vise des projets, une campagne de
  recherche de fonds en finance un — on les règle sans sortir du module. C'est
  le même écran, pas une seconde liste : l'onglet n'apparaît que si le module
  Événements, qui les tient, est allumé et lisible. Arriver sur un projet depuis
  l'un ou l'autre module y laisse le rail et le bandeau, et le lien de retour
  ramène à la liste des projets, pas à celle des structures.
- **Sur le tableau de bord, une facture échue ne s'alarme plus tout de suite** :
  le fond ambre — qui dit « ceci attend un geste » — est réservé aux factures en
  retard depuis plus d'un mois, celles-là mêmes dont la ligne passe au rouge.
  Une facture échue d'hier garde la couleur de son échéance : le paiement est
  peut-être en route, c'est la relance qui se signale, pas le retard d'un jour.
- **La carte « Campagnes » du tableau de bord s'appelle « Booking »**, du nom de
  son module : le tableau de bord porte maintenant deux sortes de campagnes — le
  démarchage et la recherche de fonds — et, sans le module autour pour le dire,
  le titre doit nommer celle dont il s'agit.
- **Les liens de synchronisation se rangent dans un menu « Synchroniser »**, sur
  la liste des projets : un bouton dans la barre d'action pour tous les projets,
  un dans chaque ligne pour celui-là seul — trois boutons côte à côte, répétés à
  chaque ligne, encombraient l'écran de gestes qu'on pose une fois pour toutes.
  Les trois liens y sont nommés par ce qu'ils montrent : **Dates publiques
  (iCal)**, **Dates publiques (JSON)** et **Infos détaillées pour l'équipe
  (iCal)** — ce dernier emporte les feuilles de route, et ne se publie pas.
  Le menu lui-même est désormais **un seul mécanisme** dans toute l'application
  (`docs/UI.md § 6`), partagé avec le « + » du déroulé d'une date et le
  « Charger un modèle » de la fenêtre Contacter.
- **Un tableau posé dans une carte la remplit, bord à bord.** C'était déjà le
  cas du tableau de bord et des campagnes d'une structure ; ce l'est désormais
  de tous — la recherche, le suivi d'une campagne de recherche de fonds, les
  lignes du décompte, les comptes, une facture. Un tableau arrêté à quelques
  pixels des bords laissait ses séparateurs de lignes flotter dans le vide, et
  la carte paraissait contenir deux cadres emboîtés. La règle est dans
  `docs/UI.md § 9` et n'a plus à se déclarer page par page : c'est ainsi que des
  écrans y échappaient.
- **Les commandes de « Mises à jour » montent en haut de la carte**, comme sur
  tous les autres écrans : « Vérifier maintenant » — qui ne change rien, il
  relit — puis la mise à jour, qui est l'action. Celle-ci n'est **mise en
  évidence que lorsqu'il y a vraiment une version à prendre** : réinstaller
  celle déjà là, ou revenir en arrière, restent des boutons discrets. Un bouton
  plein qui invite à réinstaller ce qui est installé n'invite à rien. Son
  libellé reste écrit sur téléphone, contrairement aux autres boutons d'action :
  une flèche de téléchargement ne dit pas si l'on prend une nouvelle version,
  si l'on réinstalle la même ou si l'on revient en arrière.

- **L'axe analytique appartient au projet, plus à chaque date.** Il se réglait
  date par date, alors que toutes les dates d'une même création se ventilent au
  même endroit : il se choisit maintenant sur la fiche du projet, une fois,
  et les prestations comme les factures créées depuis l'une de ses dates en
  héritent. La carte « Comptabilité analytique » disparaît de la fiche d'une
  date. À la mise à jour, un projet dont les dates portaient toutes le même axe
  le reçoit ; là où elles divergeaient, rien n'est inventé — le projet reste
  sans axe et se règle à la main, une fois pour toutes ses dates.

### Corrigé
- **« Nouvelle structure » ne faisait plus sortir du module.** Depuis la liste
  des structures vue par la recherche de fonds, créer une structure basculait
  l'écran dans le booking — rail, onglets et lien de retour compris. Le bouton
  reporte maintenant la provenance, comme le font déjà les liens vers une
  structure existante, et « Annuler » ramène à la liste du module d'où l'on
  vient.
- **Les suggestions du champ « Ajouter une structure » passaient sous l'en-tête
  du tableau** (`?p=booking_campagne_form`) : la liste était coupée en son milieu, on
  lisait la première proposition et la dernière. La barre d'outils s'élevait
  déjà au-dessus de l'en-tête collant quand un filtre y était ouvert ; elle le
  fait maintenant aussi quand ces suggestions le sont.

## [2.9.5] — 2026-10-01

### Corrigé
- **Les décomptes de `?p=spectacles` ouvraient la liste des événements sans
  filtrer.** Cliquer « 3 » dans la colonne « Annulés » d'un spectacle devait
  montrer ces trois dates ; la liste s'ouvrait en réalité sur les filtres de la
  dernière visite — 128 dates au lieu d'aucune, sur les données de test. Même
  panne sur le nombre de factures d'une structure (`?p=structures`), qui
  utilisait encore les valeurs d'avant les filtres à cases à cocher.
- **Ces liens s'écrivent maintenant avec `lien_liste_filtree()`**, qui porte le
  format attendu et vide au passage les filtres qu'on ne veut pas voir
  s'appliquer. Les quatre liens du tableau de bord, déjà corrects, y passent
  aussi : l'erreur ne se voit pas à la lecture d'une URL, autant qu'il n'y ait
  plus d'URL à relire.

### Modifié
- **La carte « Campagnes » du tableau de bord se lit dans l'ordre du temps** :
  les campagnes de la saison s'y suivent de la plus anciennement commencée à la
  plus récente, et non plus l'inverse. Une campagne bouclée en avance prend sa
  place dans cette chronologie au lieu d'être reléguée en fin de carte — rien ne
  l'en distingue à l'écran. Seules les campagnes en retard gardent la tête : ce
  sont les seules que la carte montre autrement, par une étiquette.

## [2.9.4] — 2026-09-30

### Modifié
- **Une campagne entièrement contactée reste sur le tableau de bord tant que sa
  saison court**, et y garde sa barre d'avancement. Elle disparaissait le jour
  où l'on finissait de démarcher — le statut bascule alors sur « terminée »,
  quelles que soient les dates —, alors que c'est encore la campagne du moment
  et que les réponses continuent d'arriver. Elle n'a plus de fond ambre en
  revanche : il n'y reste aucun geste à faire.

## [2.9.3] — 2026-09-30

### Modifié
- **`docs/SPEC_FACTURATION.md` rejoint le dépôt.** Il en était exclu comme « note de
  spécification locale, pas encore implémentée » alors que le module est en
  service et que le code y renvoie : le renvoi était mort pour quiconque clone
  le dépôt. Les quatre spécifications sont désormais versionnées.
- **La ligne « Manquants » de la carte Suisa ne se détache plus sur fond
  ambre** : elle attend la SUISA, pas nous. Le rouge de son nombre dit déjà
  qu'un décompte tarde. Seule « À faire » garde le fond — c'est la ligne dont
  le geste nous revient.

## [2.9.2] — 2026-09-30

### Modifié
- **Le tableau de bord montre ce qui attend un geste sur la ligne elle-même.**
  Les médaillons posés sur les titres (« 3 à contacter », « 1 en retard »,
  « 2 à faire ») disparaissent : ils annonçaient en chiffre ce que les lignes
  juste en dessous disaient déjà. À la place, la ligne concernée se détache sur
  un fond ambre très clair — une fiche à verser dont le mois est passé, une
  facture échue, une campagne ouverte, la ligne « À faire » de la carte Suisa.
  Ce qui suit son cours reste à l'encre. Les lignes de total, elles, perdent
  tout fond — un total ne demande rien : elles se fondent dans la carte comme
  son titre, un simple filet les séparant des lignes qu'elles additionnent.

### Corrigé
- **L'icône et le nom d'une campagne se posaient 4 px trop haut** dans la carte
  du tableau de bord, dès que la colonne d'avancement rendait la rangée plus
  haute qu'eux. Ils sont maintenant centrés dans leur ligne, comme le reste.
- **« Envoyé » ne ramène plus les décomptes manquants.** Le filtre SUISA de la
  liste des événements rangeait les retards avec les envois — cocher « envoyé »
  ramenait donc ce que « manquant » venait d'écarter —, et la carte Suisa du
  tableau de bord comptait chaque retard deux fois, sur sa ligne et sur celle
  des envoyés. Les sept statuts sont désormais exclusifs deux à deux, côté base
  comme côté écran.
- **Documentation du dépôt revue contre le code** : neuf affirmations fausses
  corrigées — un décompte de fichiers de tests, une dépendance oubliée
  (Cropper.js), une page confondue avec une autre, un renvoi circulaire, et
  surtout les quatre `SPEC_*.md` qui se disaient encore « à valider avant
  implémentation » pour des modules en service, dont un décrivait cinq statuts
  SUISA sur sept.

## [2.9.1] — 2026-09-29

### Modifié
- **Un événement se présente partout de la même façon.** Une seule mini-ligne
  sert désormais la carte « Événements » d'une structure, la carte « Prochains
  événements » du tableau de bord et la liste des événements sur téléphone :
  la date en pastille d'agenda, l'artiste (et son spectacle) en petit, la ville
  en grand — c'est elle qu'on cherche des yeux —, la salle en dessous, et le
  statut à droite, icône au-dessus du mot.
- **La carte « Campagnes » du tableau de bord se tient au démarchage en cours** :
  dès qu'une campagne est ouverte, elle seule s'affiche, et les campagnes pas
  encore commencées se résument à une ligne « et X autres à venir » qui mène à
  la liste. Les terminées sortent de la carte — elles sont derrière. Sans
  campagne ouverte, la carte montre la suite comme avant.
- **Le tableau de bord dit ce qui demande un geste par le gras**, plus par la
  couleur : la ligne « À faire » de la carte Suisa se met en gras comme les
  autres cartes le font, et le nom d'une campagne en cours reste à l'encre
  plutôt qu'en teal — sur une ligne entièrement cliquable, la teinte
  n'apprenait rien de plus.

## [2.9.0] — 2026-09-24

### Modifié
- **Enregistrer se trouve toujours en haut à droite.** Les onze cartes de
  réglage qui gardaient leur bouton au pied (Mon compte, Apparence, Employeur,
  E-mails, Diagnostic, Événements, Débit d'envoi, Salaire coordonné…) se lisent
  maintenant d'abord et s'ouvrent au crayon, comme le reste de l'application ;
  et les sept écrans qui sont eux-mêmes un formulaire — nouvel employé, fiche de
  salaire, facture, spectacle, campagne, structure, date — posent
  « Enregistrer » et « Annuler » dans leur en-tête, à côté de la corbeille. Plus
  rien d'important ne se cache en bas de page.
- **Ces boutons ne sont plus écrits page par page** : `carte_actions_html()` et
  `entete_form_actions_html()` les rendent pour toute l'application. Changer
  leur ordre, leur aspect ou en ajouter un se fait désormais à un seul endroit.
- **Un compte s'ajoute depuis la carte des comptes**, par le bouton « Nouveau
  compte » de sa barre d'action : une ligne de saisie s'ouvre dans le tableau et
  le compte créé s'y insère sans recharger la page. La seconde carte « Ajouter
  un compte » disparaît.
- **Le tableau des comptes se lit sur un téléphone** : huit colonnes de droits
  n'y tiennent pas, alors chaque compte s'y présente en bloc — son nom, puis un
  droit par ligne avec le nom du module, et les dates en dessous. En lecture
  comme en modification.
- **La corbeille d'un compte ne paraît qu'en modification** (Paramètres →
  Utilisateurs), comme partout ailleurs dans l'application : la ligne au repos
  ne porte que le crayon, et supprimer se trouve à côté d'enregistrer, une fois
  la ligne ouverte.

## [2.8.12] — 2026-09-23

### Modifié
- **La fenêtre « Contacter » tient en un écran.** L'expéditeur et le
  destinataire se lisent sur une rangée, de qui vers qui ; le rattachement au
  projet descend sous le message, sur la même ligne que « Enregistrer le
  brouillon » et « Envoyer » ; et il dit ce qu'il fait — « Noter dans
  l'historique du projet » remplace « Projet », sans infobulle. On écrit
  d'abord, on range ensuite. Tout s'empile sur téléphone.
- **« Charger un modèle » devient un bouton** dans la fenêtre « Contacter », qui
  déroule la liste des modèles au clic. C'est une action, pas un réglage du
  message : elle n'a pas à rester dépliée en permanence dans la barre du haut.
- **Le logo mène au tableau de bord**, dans le rail sur ordinateur comme dans
  la barre du haut sur téléphone : le geste qu'on tente d'instinct sur le logo
  d'une application.
- **La carte Campagnes d'une structure tient dans un écran de téléphone.** Le
  projet et la campagne partagent une colonne — le projet au-dessus, la
  campagne en dessous — et la période s'enroule sur deux lignes au lieu
  d'imposer sa largeur. Cinq colonnes débordaient.
- **Toutes les fenêtres de l'application se ressemblent enfin** : une barre
  colorée en haut, le titre à gauche, « Fermer » à droite, et en bas seulement
  ce qui conclut — enregistrer, envoyer, supprimer. « Annuler » disparaît du
  bas : refermer est en haut, toujours au même endroit. Les six fenêtres sont
  concernées (contacter une structure, marquer un contact, l'icône d'un
  spectacle, les trois suppressions de catégorie), et l'aperçu d'un document
  n'est plus qu'un cas particulier de la même fenêtre : celui où le contenu est
  une feuille posée sur son fond gris. La barre reste en tête quand le contenu
  défile.
- **Les fenêtres d'aperçu gardent leur barre d'outils sous les yeux.** Elle
  reste en haut quand le document défile — c'est de là qu'on imprime, qu'on
  télécharge et qu'on referme. Et « Fermer » y devient un bouton comme les
  autres, en fin de rangée à droite, au lieu d'une pastille ronde posée sur le
  coin du document.
- **Le tableau de bord n'a plus de titre : la recherche prend sa place.** Elle
  occupe la ligne d'en-tête, le bouton d'organisation des cartes à sa droite —
  le rail dit déjà où l'on est, et c'est la recherche qu'on vient chercher en
  arrivant. Une ligne de gagnée avant les cartes.

### Corrigé
- **La date d'un événement ne passe plus sous les boutons de sa carte.** Le
  champ, large comme la carte, arrivait sous « Enregistrer » et « Fermer » ;
  il fait maintenant la moitié de la largeur, et les boutons se posent à côté.
- **La carte Localisation d'un événement ne s'ouvre plus sur un grand vide.**
  Un dégagement de 96 pixels attendait un en-tête flottant qui, depuis, est
  revenu dans le flux ; les champs reprennent le retrait d'une carte ordinaire.
- **Le logo d'une facture et d'une fiche de salaire suit le thème à l'écran** :
  en thème sombre, c'est la variante pour fond sombre qui s'affiche. Les
  documents, eux, gardent celle pour fond clair — le PDF d'une facture, l'aperçu
  imprimable d'une fiche et l'e-mail qui la porte sont sur fond blanc quel que
  soit le thème de l'application.
- **Les listes déroulantes à cases à cocher ne cochent plus tout d'un coup.**
  Choisir un projet dans la fenêtre « Contacter », puis cliquer à côté, et tous
  les projets se retrouvaient cochés. En cause : le groupe de cases vivait dans
  un libellé de champ, et cliquer un libellé active la première case qu'il
  contient — celle qui, justement, coche tout. Quatre écrans étaient concernés
  (contacter une structure, le formulaire d'une campagne, et les deux
  formulaires de modèles de message).

## [2.8.11] — 2026-09-23

### Ajouté
- **Le fond de l'application se choisit** (Paramètres → Apparence) entre quatre
  décors calculés — **maillage** (le nouveau défaut), vagues, grille, courbes de
  niveau — et l'image personnalisée. Les quatre sont dessinés en SVG à partir de
  vos couleurs : ils suivent le thème, ne coûtent aucun fichier à télécharger et
  habillent aussi les écrans hors session. La page montre un aperçu du fond
  choisi, met à jour cet aperçu dès qu'on désigne une image ou qu'on coche
  « fond clair » / « fond flouté », et se lit maintenant en deux colonnes :
  couleurs à gauche, fond à droite.
  Les installations qui affichaient une image personnalisée la conservent ; les
  autres passent au maillage, les vagues restant à un clic.

### Modifié
- **La page de connexion accueille au lieu d'intituler.** « Bonjour » à la
  taille d'un titre de page remplace « Connexion » ; le cadre passe en verre
  dépoli — le même que les cartes du tableau de bord, donc le même token et le
  même comportement en thème sombre — et le logo prend ses distances avec lui. Les trois autres
  écrans hors session (mot de passe oublié, réinitialisation, installation)
  partagent ce cadre et en profitent.
- **La carte Suisa du tableau de bord se clique ligne par ligne**, comme les
  autres cartes, au lieu de porter deux boutons par ligne. L'export reste sur
  la liste des événements, là où il s'applique aux lignes affichées. Une ligne
  s'y ajoute, « Envoyés » : les déclarations parties dont le décompte n'est pas
  encore revenu, entre ce qui reste à faire et ce qui manque.

### Corrigé
- **La liste d'exclusion du mailing ne plantait plus qu'à s'ouvrir.** Elle
  lisait l'e-mail sur la table des structures, où cette colonne n'existe plus
  depuis que les coordonnées vivent sur les contacts. Le traitement de la file
  d'envoi, déclenché par le planificateur, souffrait du même mal, sans témoin.
  Les deux passent par le même fragment de requête, partagé avec les listes de
  structures.

## [2.8.10] — 2026-09-20

### Modifié
- **Ajouter un employé à une date se fait sous l'icône « personne + »**, celle
  qui sert déjà à « Nouvel employé » et à « Nouveau contact », plutôt que sous
  le « + » générique.

### Corrigé
- **Une campagne qui n'a pas commencé n'affiche plus de réponse.** Sur la fiche
  d'une structure, sa ligne montrait l'icône « aucune réponse » — qui se lit
  comme une réponse attendue et manquante — et le crayon ouvrait le sélecteur
  pour la noter, alors qu'aucun message ne peut partir avant la date de début
  et que la page de la campagne, elle, ne le propose pas. La colonne Réponse
  dit maintenant « À venir », avec la date en infobulle, pour les campagnes de
  la structure comme pour celles des structures liées. La ligne reste
  retirable : on prépare la liste. La route d'enregistrement applique la même
  règle, sans s'en remettre à l'écran.

## [2.8.9] — 2026-09-20

### Modifié
- **Les cartes translucides sont un peu plus sombres en thème sombre.** Le
  voile qui les distingue du fond éclaircissait la page — un reste du thème
  clair, où c'est le bon réflexe. Posé sur un fond déjà sombre, il délavait les
  cartes au lieu de les détacher. Il assombrit maintenant, discrètement. Même
  traitement pour les deux autres surfaces de la même famille : le bandeau
  d'en-tête et l'en-tête de la carte des lieux.

### Corrigé
- **Le bouton « Organiser les cartes » retrouve la marge droite de la page.**
  Il s'arrêtait douze pixels avant la barre de recherche et le bord des cartes.
  En cause, le conteneur interne d'un `<details>` : invisible et sans largeur
  tant que le panneau est fermé, il restait un élément de la rangée et
  récoltait l'espacement prévu entre boutons.

## [2.8.8] — 2026-09-20

### Ajouté
- **Deux logos de plus, pour les affichages minuscules.** Paramètres →
  Employeur accepte désormais une **version réduite facultative** du logo, sur
  fond clair et sur fond sombre : elle sert là où le logo s'affiche tout petit
  — la **favicone** de l'onglet du navigateur, qui n'existait pas jusqu'ici, et
  la **barre latérale**, où un logo large se réduisait à une ligne illisible.
  Un monogramme carré y tient sa place. Rien n'est obligatoire : sans version
  réduite, les logos normaux continuent d'y servir, et sans logo du tout, le
  nom de l'employeur. La favicone suit le thème du système d'exploitation, pas
  celui réglé dans l'application — c'est le navigateur qui dessine l'onglet.
  Les deux liens sont posés fond sombre d'abord : le support de l'attribut
  `media` sur une favicone est inégal, et un navigateur qui l'ignore retient le
  dernier lien — qui doit donc être la variante pour fond clair, celle d'une
  barre d'onglets par défaut.

## [2.8.7] — 2026-09-20

### Corrigé
- **Les déconnexions intempestives.** L'application accordait 60 minutes
  d'inactivité, mais PHP effaçait les sessions au bout de 24 minutes
  (`session.gc_maxlifetime`, sa valeur par défaut, que rien n'alignait sur la
  nôtre). Pire, les fichiers de session partaient dans le répertoire temporaire
  de la machine : sur un hébergement mutualisé il est commun à tous les sites,
  et le ramasse-miettes du voisin — avec sa propre durée de vie, parfois
  quelques minutes — supprimait les nôtres. Ils sont désormais écrits dans
  `data/sessions/`, à nous seuls, et la durée de vie déclarée à PHP suit celle
  que l'application applique.

### Ajouté
- **La durée de vie d'une session se règle dans Paramètres → Serveur** :
  l'inactivité tolérée (en minutes) et la durée de vie maximale (en heures).
  La carte « Session » indique aussi où les fichiers sont écrits et si le délai
  de PHP concorde, pour qu'un hébergement récalcitrant se voie au lieu de se
  deviner. Les valeurs sont bornées (5 min à 30 jours, 1 h à 90 jours) et une
  durée de vie plus courte que l'inactivité est relevée à celle-ci.

## [2.8.6] — 2026-09-19

### Modifié
- **L'œil qui montre ou cache une carte du tableau de bord ferme sa ligne**, à
  droite, au lieu de l'ouvrir : c'est l'action de cette ligne-là, et les yeux
  alignés se lisent comme une colonne.

### Supprimé
- **Le bouton « Déroulé type » d'une date.** Les cinq moments d'une journée de
  tournée restent proposés là où ils servent vraiment — en suggestions sous le
  champ « Intitulé » d'un horaire —, plutôt que posés d'office en cinq lignes
  qu'il fallait ensuite compléter et élaguer.

## [2.8.5] — 2026-09-19

### Modifié
- **Ajouter ne recharge plus la page**, partout où c'était possible : une
  information sur une date, un employé ou une facture liés à cette date, une
  salle ou un organisateur liés à une structure, une étiquette. La route renvoie
  **la ligne rendue** — le même gabarit que la liste, sorti dans un partiel, pas
  une copie — et le script l'insère, avec ce que l'insertion périme : la ligne
  qui n'est plus la dernière retrouve sa flèche, le « aucun élément » cède la
  place. Un seul comportement déclaratif (`data-ajout`) pour les six, au lieu
  d'un script par écran. Le formulaire du déroulé, lui, continue d'être déplié
  par le serveur : c'est ce qui fait que l'adresse dit ce qui est ouvert.
- **Les écouteurs d'une liste ordonnable sont délégués** plutôt que posés ligne
  à ligne : une ligne arrivée après coup a son crayon, sa croix et sa poignée —
  et calcule son total, sur la carte des employés — sans qu'on rebranche quoi
  que ce soit.
- **Choisir une campagne se fait dans un champ cherchable**, comme une
  étiquette, sur la liste des structures comme sur la fiche : le menu déroulant
  obligeait à parcourir toute la liste, alors qu'on sait laquelle on cherche. La
  liste reste fermée — on rattache à une campagne existante, on n'en crée pas
  d'ici.
- **Les rangées d'ajout posées dans une ligne sont au petit format**, champ
  compris : ajouter une étiquette ou une campagne depuis une cellule ou depuis
  la suite des pastilles d'une fiche. Le bouton s'y réduit à un « + » mis en
  évidence, sans libellé — une rangée à la taille d'une carte y faisait une
  ligne deux fois plus haute que ses voisines. Le formulaire d'étiquette de
  `?p=structures` avait son propre gabarit, à 26 px, qui ne s'accordait plus
  avec rien : il rejoint le gabarit commun.

## [2.8.4] — 2026-09-19

### Modifié
- **Trois réglages de ligne ne rechargent plus toute la page** : l'axe
  analytique d'une ligne de facture, et les interrupteurs actif/inactif d'un axe
  (`?p=compta_axes`) et d'une ligne du décompte (`?p=postes`). L'envoi part en
  arrière-plan et une pastille confirme ; ce qui change à l'écran — la ligne
  grisée, le badge « inactif » — suit la case elle-même, sans rien re-rendre. Le
  cas de la facture était le plus coûteux : une facture longue, un menu au
  milieu, et l'on se retrouvait en haut de page. Si l'appel échoue, l'envoi
  classique reprend la main.
- **Annuler l'édition d'une carte ne recharge plus la page.** Le bouton était un
  lien vers la page elle-même : tout l'écran clignotait, la position de
  défilement était perdue et les autres cartes rouvertes dans leur état par
  défaut — pour abandonner trois caractères. La carte revient en lecture sur
  place et le formulaire reprend les valeurs que le serveur avait écrites. Neuf
  cartes concernées, sur la fiche d'une date et celle d'une structure, entrées
  d'historique comprises.
- **La carte « Comptabilité analytique » d'une date se lit avant de se
  modifier**, comme ses voisines : l'axe retenu s'affiche, un crayon en haut à
  droite ouvre le menu et cède la place à « enregistrer » et « annuler ». C'était
  le dernier formulaire ouvert en permanence de la fiche.
- **Le « délier » d'une structure liée s'aligne à droite**, comme le crayon d'un
  contact juste au-dessus : il se collait au nom, donc à une abscisse différente
  d'une ligne à l'autre. La règle qui pousse les boutons au bord — le contenu
  prend la place restante — valait pour les champs d'une rangée de liaison, pas
  pour son texte ; elle était en revanche recopiée pour les contacts et les
  boîtes d'envoi. Une seule règle désormais, pour toutes les rangées.
- **Le crayon d'une boîte d'envoi ne se cache plus derrière le survol**
  (Paramètres → E-mails) : le dernier des trois à le faire.
- **Les boutons « Lier » et « Ajouter » se ressemblent enfin.** Ils avaient trois
  tailles, quatre icônes et parfois aucun libellé selon l'écran. Deux verbes
  désormais : **Lier** (`link`) pour rattacher une entité qui existe déjà des
  deux côtés, **Ajouter** (`plus`) pour verser une entrée dans une liste. Tous
  au format d'un champ — ils faisaient douze pixels de moins et pendaient au
  milieu de leur rangée —, tous avec leur libellé, effacé sous 800 px où la
  rangée n'a plus la largeur d'un mot. Huit rangées concernées, sur la fiche
  d'une structure, celle d'une date et celle d'une facture.
- **Supprimer une date se fait depuis un crayon**, en haut à droite de sa fiche :
  il découvre la corbeille, la croix la referme, et « Feuille de route » s'efface
  pendant ce temps. `?p=evenement` était le dernier écran de consultation à
  garder une suppression à portée de clic permanent. La bascule lecture/édition
  d'un en-tête de page est devenue générique (`.entete-editable`) au lieu d'être
  réécrite par page — `?p=structure` s'en sert désormais aussi.
- **Les cartes du tableau de bord se rangent au glisser-déposer**, comme toutes
  les listes ordonnables de l'application ; les flèches restent en repli sans
  JavaScript.
- **Le menu « Organiser les cartes » se referme au clic à côté**, comme les
  autres menus.
- **Toutes les corbeilles sont rouges, sans exception** : celle des étiquettes,
  dans leur entonnoir, était grise et ne rougissait qu'au survol.
- **Les couleurs de l'historique d'une structure suivent le thème sombre** :
  trois teintes y étaient écrites en dur.
- **Onze boutons d'icône seule ont reçu leur libellé accessible**, deux leur
  infobulle *et* leur libellé. Un lecteur d'écran annonçait « bouton » sans rien
  de plus.

### Corrigé
- **Un lien de désinscription ne désinscrit plus tout seul.** Il ouvre une page
  de confirmation, et c'est un bouton qui agit : l'antivirus d'une messagerie ou
  l'aperçu de lien d'un client mail suit les URL d'un message pour les
  inspecter, et désinscrivait la structure sans que personne n'ait rien cliqué.

## [2.8.3] — 2026-09-18

### Ajouté
- **Le spectacle a son créneau dans le calendrier de l'équipe.** L'heure de
  représentation d'une date — celle qui s'affiche sur sa fiche — ne vivait que
  dans la description de la bande de journée, où aucun agenda ne sait la poser
  sur une grille horaire. Elle pose maintenant son propre événement, « Spectacle
  — <date> », de début à fin. Il reste distinct d'un éventuel « Show » du
  déroulé : celui-là est ce que l'équipe se note, celui-ci ce que la date
  annonce.

### Modifié
- **La feuille de route se lit par sections**, à l'écran comme au papier :
  Infos publiques, Déroulé (dans son cadre), Adresses, Contacts, Pièces jointes,
  Notes, puis Organisation. Elle mêle par nature des choses de natures
  différentes ; les ranger est ce qui permet de retrouver un code d'entrée ou un
  numéro sans tout relire. C'est le même découpage que la description du
  calendrier d'équipe, et le même code qui le calcule — la feuille n'existe pas
  en deux versions qui divergeraient à la première retouche.
- **La carte « Déroulé » d'une date s'appelle « Infos supplémentaires ».** Elle
  ne porte pas que le déroulé : on y saisit aussi des adresses, des contacts,
  des pièces jointes et des notes, dans l'ordre où on les a. C'est la feuille de
  route qui les range ensuite par section.
- **La description d'une date, dans le calendrier de l'équipe, se lit par
  sections.** Elle était une suite de lignes toutes pareilles, où retrouver une
  adresse ou un numéro demandait de tout relire. Elle s'ouvre maintenant sur
  **Infos publiques** (le lieu, le statut, le lien, les remarques), puis vient
  **Déroulé** — chaque ligne commençant par son heure, pour qu'elles se lisent
  en colonne —, puis **Adresses**, **Contacts**, **Pièces jointes** et
  **Notes**. L'heure de représentation prend sa place dans le déroulé, à son
  rang chronologique, entre le repas et les loges libérées : la journée se lit
  d'une traite, sans remonter chercher l'heure du concert ailleurs. Les contacts de l'organisation, avec leurs structures mères, y
  rejoignent ceux notés sur la feuille : c'est à eux qu'on téléphone en
  arrivant, et l'agenda est ce qu'on a sous la main ce jour-là. Une section sans
  contenu ne laisse pas de trou.

### Corrigé
- **Les cases à cocher des listes tombent sous le titre de la page.** Sur
  `?p=compta_ecritures`, `?p=evenements_liste` et `?p=structures`, leur colonne
  était calée sur une valeur fixe alors que le titre, les onglets et le champ de
  recherche suivent tous la gouttière fluide de la page : l'écart se creusait
  avec la fenêtre — six pixels sur un portable, quinze sur un grand écran. La
  colonne se cale désormais sur cette même gouttière, et la case s'y aligne à
  gauche plutôt qu'au centre de sa colonne. Le bouton « retirer les filtres »,
  qui la précède dans l'en-tête, y gagne au passage dix pixels de dégagement.
- **Les messages de confirmation d'« Infos supplémentaires » disent ce qui vient
  d'être fait** : « Information ajoutée », « modifiée », « supprimée », « Ordre
  enregistré », « Déroulé type ajouté ». Un message unique — « Feuille de route
  enregistrée » — parlait de la feuille entière alors qu'on venait de toucher à
  une seule ligne, et laissait douter du geste qu'on venait de faire.
- **Sur téléphone, les icônes d'une ligne un peu longue sortaient de la carte.**
  La poignée de glisser-déposer y est masquée, donc retirée de la grille : les
  deux éléments restants se rangeaient dans les deux premières pistes, le texte
  dans celle qui s'étire à son contenu et les boutons dans celle qui n'avait
  plus rien à leur donner. La ligne compte désormais deux pistes sur téléphone,
  puisqu'elle a deux éléments.
- **Sur téléphone, les boutons d'une ligne du déroulé se superposaient au
  texte** : leur colonne, à laquelle on avait retiré toute largeur minimale,
  se réduisait à rien et ses boutons débordaient par-dessus la ligne — cinq
  d'entre eux en mode édition. Elle réserve désormais exactement ce qu'ils
  occupent, et en édition ils prennent leur propre rangée sous le formulaire :
  cinq boutons et des champs ne tiennent pas côte à côte sur 285 px.
  « Enregistrer » y perd son libellé, son fond plein suffisant à le distinguer —
  et il prend l'icône et la boîte de ses voisins, sans quoi il gardait celles
  d'un bouton à texte : une icône plus petite dans un cadre plus large.
- **Une date annulée ou en option ne l'était que sur sa bande de journée** dans
  le calendrier de l'équipe ; ses horaires, eux, s'affichaient comme confirmés.

## [2.8.2] — 2026-09-17

### Ajouté
- **Envoyer la feuille de route à l'équipe** : un bouton dans la fenêtre
  d'aperçu l'adresse par e-mail à tous les employés liés à la date. Même
  transport que les fiches de salaire, et le même corps que celui affiché à
  l'écran et à l'impression — un document HTML autonome qui embarque sa feuille
  de style, puisqu'un client mail ne va pas chercher un fichier CSS. Un message
  par personne plutôt qu'un envoi groupé en copie : les adresses de l'équipe
  n'ont pas à circuler entre elles, et un échec sur l'une n'emporte pas les
  autres. Le compte rendu distingue les envoyés, les échecs et ceux qui n'ont
  pas d'adresse — sans quoi on croirait la feuille partie à tout le monde. Le
  bouton reste visible mais empêché quand personne n'est joignable, la raison
  au survol.
- **Le glisser-déposer ne recharge plus la page** sur les listes plates — le
  déroulé d'un événement et les lignes du décompte. Le dépôt part en arrière-plan
  et la ligne bouge dans la page une fois l'enregistrement confirmé : plus
  d'écran qui clignote, plus de position de défilement à restaurer. Si l'appel
  échoue — réseau coupé, session expirée —, l'envoi classique prend le relais et
  la page montre l'état réel, plutôt que de laisser une ligne déplacée à l'écran
  et pas en base. Les listes hiérarchiques (plan comptable, spectacles,
  catégories, pays) rechargent encore : un dépôt y change aussi le niveau et le
  parent.
- **Le déroulé d'un événement se réordonne au glisser-déposer**, comme le plan
  comptable, les lignes du décompte ou les spectacles : poignée à gauche, barre
  d'insertion, et c'est le serveur qui renumérote — la page n'invente aucun
  rang. Les flèches restent en repli sans JavaScript, empêchées aux extrémités.
  La carte adopte du même coup le reste du motif des listes ordonnables :
  crayon en bout de ligne, lecture et formulaire tous deux dans le document — si
  bien que sans JavaScript, on édite directement, sans rien avoir à basculer.
- **`docs/UI.md`, les conventions d'interface de l'application** : où vivent les
  actions, comment on modifie une ligne, comment on en supprime une, comment on
  les réordonne, quelles fenêtres existent et laquelle utiliser, ce qu'une page
  imprimable doit déclarer, le vocabulaire des icônes et des couleurs. Écrit
  pour ne plus redécider à chaque écran, et à tenir à jour dès qu'une convention
  change. `CLAUDE.md` y renvoie.

### Modifié
- **Modifier une ligne de liste se fait partout de la même façon.** En lecture,
  un crayon, **tout à droite** de la colonne d'actions. Au clic, il cède la
  place à trois boutons : **Enregistrer** en évidence, **Supprimer** en rouge,
  et **Annuler** — une croix qui manquait sur la plupart des écrans, à commencer
  par la ligne d'un employé. La croix se pose **exactement à l'emplacement du
  crayon**, en dernier : un seul et même endroit pour ouvrir l'édition et pour
  la refermer, où que soit la souris quand on change d'avis. Tous ces boutons
  sont au petit format — une ligne de liste n'a pas la place d'une barre de
  carte. La corbeille, elle, ne se montre plus qu'en édition : un geste
  irréversible n'a pas à être à portée de clic quand on ne fait que lire. Onze
  écrans s'alignent : plan comptable, lignes du décompte, spectacles, catégories
  de structure, pays et régions, tags, axes analytiques, comptes bancaires,
  salaires horaires et unités, déroulé d'un événement, employés d'une date. Les
  cadres qui s'ouvrent à la place d'une ligne — contacts, boîtes d'envoi,
  modèles de message — suivent le même ordre.
- **Toutes les corbeilles de l'application sont rouges** — dix-huit d'entre
  elles étaient de simples boutons neutres, qui se confondaient avec les actions
  voisines alors qu'elles sont les seules dont on ne revient pas.
- **Un bouton d'icône seule a enfin la hauteur d'un bouton à libellé.** Faute de
  ligne de texte, sa hauteur ne venait que de l'icône et de son remplissage —
  près de six pixels de moins que le bouton voisin, visible dès que les deux se
  touchent dans une barre d'actions (« Contacter » et « Modifier » sur une fiche
  structure). Il reprend maintenant la boîte de référence des boutons, dérivée
  du remplissage réel : égalité exacte au dixième de pixel, dans les barres de
  page comme dans les lignes de liste.
- **Deux tailles de boutons, et elles ne se mélangent plus** : normale pour ce
  qui commande une page ou une carte, petite pour ce qui commande une ligne. Un
  bouton d'icône déclaré petit ne l'était en réalité jamais — sa règle de
  remplissage l'emportait —, si bien qu'une corbeille ou une croix dépassaient
  de la ligne qu'elles servent, et du crayon de l'historique d'une structure.
  Trois boutons faisaient l'inverse, petits là où ils commandaient une carte
  entière : « Nouveau contact » et le crayon des structures liées d'une fiche,
  la suppression d'une campagne.
- **Les deux boutons de la carte « Déroulé » sont au format normal**, comme
  toutes les actions d'une carte : le « + » qui déplie les types d'élément et
  « Déroulé type » étaient restés petits.
- **La carte « SUISA » d'une date se lit avant de se modifier.** Elle était un
  formulaire ouvert en permanence, avec sa case « s'applique » dans l'en-tête et
  ses deux boutons au pied du cadre. Elle suit maintenant le motif des autres
  cartes de la fiche : ce qui a été déclaré se lit d'un coup d'œil, un crayon en
  haut à droite ouvre l'édition et cède la place à « enregistrer » et « annuler »
  au même endroit.
- **« Modifier » est toujours le dernier bouton d'une barre d'actions**, tout à
  droite, et la suppression n'y est plus : elle vit sur l'écran de modification.
  Reste sur cette barre ce qui ne modifie rien — consulter, imprimer, envoyer,
  contacter, émettre. La règle est écrite dans `docs/UI.md § 1`, avec le tableau
  des écrans concernés. S'alignent : la fiche d'un employé (sa corbeille rejoint
  `?p=employe`) et le brouillon de facture (« Émettre » passe devant
  « Modifier »).
- **Supprimer un brouillon de facture se fait depuis l'écran qui le modifie**,
  plus depuis celui qui le consulte — et le retour, depuis cet écran, ramène à
  la facture plutôt qu'à la liste. Le lien de provenance (`?depuis=`) continue
  de voyager, pour que la facture garde son propre retour : l'événement, la
  structure, d'où qu'on soit parti.
- **Supprimer une fiche de salaire se fait depuis l'écran qui la modifie.** La
  corbeille a quitté la fiche consultée — qu'on ouvre cent fois pour la lire,
  l'imprimer ou l'envoyer — pour l'écran d'édition, où l'on ne vient que pour y
  toucher. « Modifier » ferme désormais le groupe d'actions, à droite.
- **Le nom d'une structure se modifie depuis les actions de la page.** Le crayon
  a quitté le titre pour rejoindre la droite de « Contacter », et il y cède la
  place au trio habituel — enregistrer, supprimer, annuler, la croix à son
  emplacement exact. Le titre devient un champ pendant ce temps, et « Contacter »
  s'efface : on renomme ou on écrit, pas les deux. La suppression de la structure,
  jusque-là offerte en permanence, n'est plus qu'à portée de ce mode.
- **Supprimer une campagne se fait depuis l'écran qui la modifie**, plus depuis
  celui qui la suit : la page de suivi sert à démarcher, on y clique cent fois
  sans jamais vouloir détruire quoi que ce soit.
- **Le crayon d'une ligne ne se cache plus derrière le survol** : sur la carte
  « Contacts » d'une structure et dans son historique, il n'apparaissait qu'au
  passage de la souris — invisible pour qui ne le cherchait pas déjà. Il est
  désormais visible en permanence, comme partout ailleurs.

### Corrigé
- **La ligne d'un employé, sur la fiche d'un événement, était mal
  proportionnée** : les quatre champs de « Durée et taux horaire » s'entassaient
  sur deux lignes dans un cadre bridé à 150 px — l'unité et le barème,
  illisibles — pendant que « Employé », « Fiche de salaire », « Axe » et « Total
  brut » s'étalaient sur 160 à 210 px pour un nom et deux menus. Ces colonnes se
  serrent désormais sur leur contenu et la durée prend tout le reste : 455 px au
  lieu de 259, les quatre champs sur une seule ligne, même lorsque le taux
  manuel s'ajoute aux trois autres.
- **Le bouton « Imprimer / PDF » ne faisait rien** sur six des huit documents
  imprimables : `data-print` n'est traité que dans `assets/app.js`, qu'une page
  d'impression ne charge pas. Décompte de salaire, certificat, rappel de
  facture, analyse analytique, analyse par axe et bilan sont concernés.
- **Une poignée de glisser-déposer s'affichait sans JavaScript**, sur les cinq
  listes ordonnables, alors qu'elle n'y répond à rien — un contrôle mort qu'on
  saisit quand même. Elle n'apparaît plus qu'une fois le script en place, les
  flèches de repli tenant le rôle jusque-là.
- **Le retour, depuis la modification d'une fiche de salaire, ramène à cette
  fiche** et non plus à la liste : c'est d'elle qu'on vient, c'est son seul
  accès. Le lien de provenance (`?depuis=`) continue de voyager, pour que la
  fiche garde de son côté son propre retour — l'employé, la recherche, d'où
  qu'on soit parti.
- **L'écran de modification d'une fiche de salaire paraissait hors du module** —
  et pour deux raisons. La route `fiche_edit` n'était déclarée dans aucun onglet
  de navigation : l'application ne savait donc pas à quel module elle
  appartenait, et la page perdait d'un coup son titre « Salaires », sa rangée
  d'onglets, sa couleur de module et la mise en évidence dans le rail. Il lui
  manquait par ailleurs les deux conteneurs qui portent le fond blanc pleine
  largeur du module (`.module-content`), si bien que la feuille de style la
  traitait comme une page de paramètres. Elle a maintenant exactement l'en-tête,
  la couleur, la largeur et le fond de la liste des fiches.
- **Le lien de retour contextuel était perdu au délien d'une structure liée**
  (`?depuis=…`) : la fonction qui dessine ces lignes ne recevait pas le
  paramètre, laissé vide sans que rien ne le signale.

## [2.8.1] — 2026-09-17

### Corrigé
- **Les pages d'impression servaient une feuille de style périmée.** Leur lien
  vers `assets/app.css` n'emportait pas le numéro de version que pose le reste
  de l'application : le navigateur ressortait donc la copie qu'il avait en
  cache, d'avant la dernière mise à jour. Sur la feuille de route, cela donnait
  un logo resté à sa taille d'origine et un déroulé sans son cadre, alors que le
  fichier sur le serveur était à jour. Les huit documents imprimables sont
  concernés.
- **En thème sombre, les documents s'imprimaient en encre claire sur papier
  blanc** — donc illisibles, à l'écran comme au papier. Une feuille est blanche
  par nature : les huit pages d'impression se déclarent désormais en thème
  clair, quel que soit le réglage de la machine.
- **La marge intérieure de la feuille de route s'ajoutait à celle de la page**
  à l'impression : déclarée après la remise à zéro de `@media print`, elle lui
  survivait.

### Modifié
- **L'aperçu d'un document montre ce qui sortira de l'imprimante.** Le titre
  d'une feuille se lit à l'encre dans les deux cas : il était rempli d'un
  dégradé à l'écran et d'encre sur le papier — un aperçu qui ne montre pas le
  résultat ne sert à rien.

## [2.8.0] — 2026-09-16

### Ajouté
- **Feuille de route d'un événement** : une carte « Déroulé » sur la fiche, où
  l'on empile ce qu'il faut avoir sous les yeux le jour même — **horaires** (get-in,
  balances, catering, show), **adresses** (salle, hôtel, parking),
  **contacts** (régisseur, accueil artiste, hébergement), **pièces
  jointes** (fiche technique, réservation d'hôtel) et **notes**. Une seule liste
  pour les cinq types — ajoutés depuis un « + » qui les déplie en menu —, dans
  l'ordre où on la lit : celui de la journée, pas rangée par catégorie, des
  flèches réordonnant ligne à ligne. Un bouton
  **« Déroulé type »** pose les cinq moments d'une journée de tournée d'un coup
  — Départ, Get-in, Soundcheck, Repas, Show — puisque ce sont les mêmes d'une
  date à l'autre, seules les heures changeant ; on élague ce qui ne sert pas et
  l'on complète à la ligne, l'intitulé étant proposé à la saisie. Un contact
  se reprend du carnet d'adresses, et reste alors à jour si la fiche change ;
  ou se saisit sur place, pour ce qui n'y figure pas — un hébergement chez
  l'habitant n'est dans aucune structure. Rien de tout cela n'est public : la
  feuille de route ne part jamais dans l'export du site.
  Les **pièces jointes** (8 Mo, PDF, image, texte ou bureautique) sont rangées
  sous `data/`, que le serveur web refuse de servir, et ne se téléchargent que
  par une route qui vérifie la session — contrairement aux logos, qui vivent
  dans `uploads/`. Le format est reconnu au contenu du fichier, pas à son nom.
  Supprimer une pièce jointe efface le fichier avec elle.
  La feuille **se consulte d'un coup d'œil** : un bouton « Feuille de route » en
  haut de la fiche, à côté de la suppression, l'ouvre dans la fenêtre d'aperçu
  partagée de l'application — celle d'un décompte de salaire, d'un certificat ou
  d'un bilan. Elle y réunit ce que la date dit publiquement (statut, audience,
  lieu, festival, lien, remarques), les **structures organisatrices avec leurs
  contacts** — repris du carnet d'adresses, donc toujours à jour —, leurs
  **structures mères** (l'association qui fait tourner la salle, la faîtière
  d'un festival : c'est souvent là qu'est l'administration, et la personne qu'on
  appelle quand la salle ne répond pas) et tout le déroulé. La date, le lieu et
  la ville sont mis en évidence en tête de feuille : ce sont les trois choses
  qu'on y cherche des yeux. C'est la page d'impression elle-même qui s'y affiche
  (`?p=evenement_feuille_imprimer`) : une seule feuille, qu'on lise à l'écran ou
  qu'on l'emporte sur papier.
  Fenêtre et papier partagent leur contenu, pour qu'ils ne divergent pas à la
  première retouche. Les deux restent offerts en lecture seule — consulter
  n'est pas modifier.
- **Calendrier iCal de l'équipe**, avec son **propre jeton**, distinct de celui
  de l'export public. Ce flux-là montre tout ce que l'autre tait : les dates en
  option, celles qui ne sont pas répertoriées, et le contenu des feuilles de
  route. Chaque date y figure deux fois — une **bande de journée** qui porte la
  feuille entière dans sa description et les pièces jointes en `ATTACH`, et un
  **événement daté par horaire** (get-in, balances, show), pour que la journée
  se lise dans la vue « jour » d'un téléphone. Les liens se copient depuis la
  liste des spectacles, globalement ou pour un seul d'entre eux. Un abonnement
  iCal ne sait pas s'authentifier autrement qu'en portant son secret dans
  l'URL : ce lien **est** un mot de passe, et régénérer son jeton
  (Paramètres → Événements) est la seule façon de révoquer — pour tout le monde
  à la fois. Les pièces jointes qu'il référence se téléchargent avec ce jeton,
  sans session, et seulement avec lui.
- **Un événement porte une adresse et un horaire** : rue et code postal dans la
  carte « Localisation », heures de début et de fin dans « Informations ». Ce
  sont des champs **publics**, au même titre que la ville, la salle ou le
  festival : ils partent dans l'export JSON et dans le flux iCal — une adresse
  de représentation ouvre un itinéraire depuis l'agenda, une heure de spectacle
  dit quand s'y trouver. Un événement **privé** n'expose toujours que sa date.
  Les deux restent facultatifs : une date de tournée se pose des mois avant que
  l'horaire soit connu, et l'événement reste alors une journée entière dans les
  agendas, comme avant. Les heures se lisent en heure locale du lieu et partent
  en UTC dans le flux, heure d'été comprise ; une fin antérieure au début se lit
  comme le lendemain — un concert qui commence à 22 h et finit à 0 h 30 est la
  nuit même, pas un événement de vingt-trois heures.

### Modifié
- **La sauvegarde devient complète : la base ET les fichiers déposés**, dans une
  archive. La base ne mémorise que l'*emplacement* des logos, photos d'employés,
  icônes de spectacle, feuilles SUISA et pièces jointes — jamais leur contenu :
  une base restaurée seule rendait une application aux images cassées et aux
  fichiers introuvables. La page d'export s'en tirait par une consigne — « pense
  à sauvegarder aussi le dossier `uploads/` » —, du genre dont on se souvient le
  jour où il est trop tard. L'archive embarque désormais `base.sqlite` (toujours
  un instantané `VACUUM INTO`, indépendant du WAL), `uploads/`, `data/fichiers/`
  et une note `SAUVEGARDE.txt` qui explique comment restaurer — pour le jour où
  on l'ouvre des mois plus tard, sur une autre machine, sans le README sous la
  main. Format ZIP, ou TAR.GZ sur un hébergement sans l'extension `zip` ; si
  aucune des deux n'est disponible, le téléchargement retombe sur la base seule
  et la page le dit au lieu de le laisser croire. Un échec (disque plein, droits
  manquants) ramène sur la page d'export avec un message, plutôt que de livrer
  une archive tronquée que rien ne distingue d'une sauvegarde valide.

## [2.7.11] — 2026-09-13

### Corrigé
- **Le lien de retour d'une fiche de structure se perdait au premier geste** :
  arrivé depuis une campagne, un événement ou la recherche, on garde en haut de
  page un « ← Test » qui y ramène. Il vit dans l'URL (`?depuis=campagne:5`), or
  les formulaires de la fiche postaient vers `?p=structure_xxx` sans l'emporter
  — délier une campagne, poser un tag, enregistrer une carte suffisait donc à le
  faire disparaître. Chaque action de la fiche le reporte désormais, comme le
  faisaient déjà les fiches de salaire, les factures et les événements.
- **La confirmation d'enregistrement de la ville s'affichait dans le cadre de
  la ville** (`?p=structure`) au lieu de flotter en haut de la page comme
  toutes les autres. Une règle la ramenait en flux de peur que la carte
  géographique, en absolu plein cadre, ne la recouvre — mais une pastille
  flottante passe au-dessus de tout, et la règle ne faisait que l'enfermer.

## [2.7.10] — 2026-09-13

### Ajouté
- **« À contacter » dans le filtre de la colonne « Suivi »**, et avec lui les
  quatre états du démarchage : à contacter, sans réponse, pas intéressé,
  intéressé — ceux-là mêmes que découpe la barre d'avancement. Trois vivent sur
  le lien campagne↔structure ; le quatrième n'est pas une valeur mais l'absence
  de prise de contact, d'où une condition SQL partagée avec le compte de la
  barre. La colonne se trie dans le même ordre.

### Modifié
- **Les couleurs du démarchage s'alignent sur la jauge** : teal pour
  « intéressé » — la couleur de ce qui est acquis partout ailleurs —, rouge pour
  « pas intéressé », ambre pour « sans réponse » — l'ambre de ce qui est en
  suspens, comme « à payer » ou « SUISA à faire » —, gris pour ce qui reste à
  contacter. Le sélecteur de réponse, les segments de la barre et sa légende
  disent désormais la même chose de la même façon, et la légende porte les
  icônes du tableau : elle en devient la clé de lecture.
- **La bulle « déjà contactée » disparaît devant le sélecteur de réponse** : ce
  sélecteur n'apparaît que sur une structure contactée, sa seule présence le
  disait déjà.
- **« Actions » et « Réponse » n'en font plus qu'une, « Suivi »**, dans le suivi
  d'une campagne. Les deux gestes se suivent : tant que le contact reste à
  faire, on agit et il n'y a pas de réponse à noter ; une fois qu'il a eu lieu,
  il n'y a plus rien à déclencher et c'est la réponse qui compte. Une ligne
  n'avait donc jamais les deux — c'étaient deux demi-colonnes vides côte à côte.
  Le tableau, qui débordait de 64 px depuis l'ajout de la colonne
  « Campagnes », tient de nouveau dans sa zone.
- **Le suivi d'une campagne se resserre sur téléphone** : le type de structure
  et la date de dernière modification sortent de la fiche — sur cet écran on
  démarche, et ces deux-là ne décident de rien — et les boutons prennent leur
  place à droite, à portée de pouce en bout de ligne plutôt qu'à la ligne
  suivante. La date du dernier contact, elle, reste : c'est elle qui décide
  d'une relance, et elle se range sous les boutons qui la déclenchent.
- **« Contacté » passe après « Modifié »** dans les listes de structures : elle
  jouxte désormais la colonne « Suivi » du démarchage, qui prolonge la même
  question — à quand remonte l'échange, et où en est-il. La date de
  modification, qu'on consulte rarement, passe devant.

### Corrigé
- **Les tags et les campagnes se recouvraient en mini-carte** (`?p=structures`
  comme le suivi d'une campagne) : les deux cellules étaient posées sur la même
  rangée de la grille, la seconde masquait la première. Chacune a la sienne.
- **Les boutons d'ajout et de retrait de campagne ne faisaient rien dans le
  suivi d'une campagne** : le « + » et la croix de la colonne « Campagnes »
  ouvrent un formulaire unique, posé une seule fois hors du tableau, et cet
  exemplaire n'existait que sur `?p=structures`. Il est désormais partagé par
  les deux écrans, avec son repli sans JavaScript — qui ramène à la campagne
  d'où l'on vient, et non plus à la fiche de la structure.
- **Le nom se décollait de la ville de 22 px en mini-carte**, dans le suivi
  d'une campagne : les boutons et la date du dernier contact font 61 px à eux
  deux quand le nom et la ville n'en font que 38 en vis-à-vis, et ce surplus
  étirait les rangées de la grille — en blanc, tantôt entre le nom et la ville,
  tantôt avant les étiquettes. Cette colonne est désormais posée hors flux,
  comme les dates qu'elle remplace : elle ne pousse plus rien, et les étiquettes
  reprennent juste sous la ville, le long de la date. Au passage, la date prend
  l'air : elle touchait les boutons et se lisait avec eux comme un seul bloc.
- **Le champ de recherche du suivi d'une campagne s'arrêtait 20 px avant le
  bord** : le compte de structures qui le suit reste vide tant que rien n'est
  filtré ni cherché, mais un élément vide occupe quand même sa place dans la
  barre d'outils — l'espacement qui le précède était compté. Il en sort tant
  qu'il n'a rien à dire.

## [2.7.9] — 2026-09-12

### Ajouté
- **Trier les listes en cliquant sur un en-tête de colonne.** Sept listes le
  portent — structures, suivi d'une campagne, fiches de salaire, employés,
  événements, factures, écritures — soit **44 colonnes**. Le tri se fait en SQL
  et non sur la page affichée : ces listes sont paginées, et trier les cent
  lignes qu'on a sous les yeux, sur trente pages, ne dirait rien.
  Il est mémorisé comme les filtres et la taille de page — il
  survit à un changement de page, de filtre ou de recherche. Trois états au
  clic : croissant, décroissant, puis **retour à l'ordre par défaut** de la
  liste, sans quoi on ne retrouverait plus jamais « la plus récente d'abord »
  une fois qu'on a trié.
  Les intertitres de mois ou d'année s'effacent quand le tri n'est plus
  chronologique : ils ne sépareraient plus rien.
  Le suivi d'une campagne le porte aussi, avec une colonne de plus : **Réponse**
  — la trier remonte ce qu'il reste à noter.
- **La colonne « Campagnes » dans le suivi d'une campagne.** Elle n'y figurait
  pas, au motif qu'on est déjà dans l'une d'elles ; mais ce sont les AUTRES
  qu'elle montre, et savoir qu'une salle est déjà démarchée ailleurs change la
  façon de l'aborder.

## [2.7.8] — 2026-09-11

### Ajouté
- **Un seul entonnoir « Lieu »** dans la colonne « Ville » de `?p=structures` et
  du suivi d'une campagne, à la place des trois (Pays, Région,
  Département/canton) qui posaient la même question sans jamais répondre à la
  dernière : **la ville est enfin filtrable**. On tape « genè » et on obtient le
  canton *et* la ville, chacun annoncé par son niveau ; on coche ce qu'on veut,
  de n'importe quel niveau, et les valeurs se cumulent en **OU** — « Suisse ou
  Lyon » est la question qu'on pose à une liste unique, pas leur intersection.
  Les pays, régions et départements sont dans la page ; les quinze cents villes
  arrivent au premier clic dans le champ, pour ne pas alourdir un écran qui pèse
  déjà quatre mégaoctets. Sans JavaScript, on filtre comme avant — pays, région,
  département.
- **Organiser les cartes du tableau de bord** : un bouton d'engrenage en haut à
  droite ouvre la liste des cartes, où l'on change leur ordre et masque celles
  dont on n'a pas l'usage. C'est un réglage **par compte** — deux personnes qui
  partagent l'installation ne suivent pas le même travail — enregistré dans
  `utilisateur_preferences`. Une carte qui apparaît plus tard (module activé,
  droit accordé) se range à la fin, visible : mieux vaut la voir arriver que la
  manquer.

### Corrigé
- **Un panneau de filtre passait sous les en-têtes des colonnes suivantes.**
  Chaque en-tête est collant, donc son propre contexte d'empilement : le
  `z-index` du panneau ne valait qu'à l'intérieur du sien, et à égalité entre
  en-têtes c'est l'ordre du document qui tranche — le filtre « Ville » passait
  sous « Catégorie », « Tags » et les suivantes. C'est l'en-tête qui porte un
  panneau ouvert qu'on élève désormais, pas le panneau. Vérifié sur les
  vingt-cinq entonnoirs des cinq listes concernées.

## [2.7.7] — 2026-09-10

### Ajouté
- **Un entonnoir « Région »** dans la colonne « Ville » de `?p=structures` et du
  suivi d'une campagne, à côté de Pays et Département/canton — du plus large au
  plus fin. Il remplace le filtre de région qui n'existait que sous forme de
  lien depuis Paramètres → Pays : invisible dans la liste, il demandait un
  bandeau pour signaler qu'il était actif. C'est maintenant un filtre comme les
  autres, qui se coche, se lit dans les filtres actifs et se mémorise.
- **« Ajouter à une campagne » et « Retirer d'une campagne » dans la
  modification groupée**, sur `?p=structures` comme sur le suivi d'une
  campagne : le pendant des deux actions de tag, sur l'autre liaison. Ranger
  vingt salles dans une tournée ne demande plus vingt allers-retours. Le retrait
  est confirmé — le lien campagne↔structure porte la réponse reçue, le défaire
  l'efface ; l'ajout, lui, ne détruit rien et ne demande rien.

### Corrigé
- **La carte « Campagnes » du tableau de bord débordait de sa carte.** Deux
  causes, chacune une largeur minimale qu'aucune troncature ne réduit : le nom
  de campagne tenait sur une seule ligne (tronquer d'un « … » ne raccourcit pas
  le texte aux yeux du calcul de largeur) et la colonne « Avancement »
  réclamait la jauge PLUS son compte, côte à côte et insécables. Le nom passe
  sur deux lignes au plus, la jauge de 120 à 80 px, le compte sous elle plutôt
  qu'à côté. Sans `@media` : ce qui compte n'est pas la largeur de l'écran mais
  celle de la carte, et le tableau de bord en range trois par rangée — sur un
  grand écran, une carte de tableau de bord est déjà étroite. Vérifié de 300 à
  2560 px.
- **Un lien de région depuis Paramètres → Pays laissait le filtre de campagnes
  actif**, et menait donc à moins de fiches que le nombre annoncé juste à côté.
  Ces liens vident tous les filtres pour que le compte soit exact ; celui-là
  avait été oublié à l'ajout de la colonne « Campagnes ».

## [2.7.6] — 2026-09-10

### Ajouté
- **Le suivi d'une campagne gagne les cases à cocher et la barre d'action
  groupée de `?p=structures`** : on modifie les fiches d'une sélection — tag,
  statut, ville, catégorie… — sans quitter le démarchage. Même barre, mêmes
  actions, même annulation ; côté serveur c'est le même code qui les applique.
- **Les tags se posent et se retirent depuis le suivi d'une campagne**, comme
  dans la liste des structures. En démarchant on range (« déjà relancé », « à
  rappeler en janvier ») : aller-retourner sur chaque fiche pour poser un mot
  n'avait pas de sens.

### Modifié
- **La liste des campagnes se resserre sur téléphone** : le nom du projet
  s'efface au profit de sa seule icône, la période sort, et « État » rejoint
  « Avancement » — la progression si la campagne est en cours, son état sinon.
  La même fusion que la carte du tableau de bord.

### Corrigé
- **Le tableau de la carte « Campagnes » débordait de sa carte sur téléphone.**
  Le nom, tronqué d'un « … », gardait quand même sa largeur de texte entier
  comme largeur minimale : la colonne s'étirait de deux cents pixels. Il passe
  désormais sur deux lignes au plus.
- **Les pastilles de projet, encore mal centrées dans `?p=campagnes`** — et
  d'autant plus visiblement qu'une campagne portait plusieurs projets. Le
  correctif de 2.7.5 ne traitait que le nom passé sur deux lignes ; la rangée
  elle-même restait un flux de texte, où chaque pastille se cale sur la ligne de
  base de son icône. Une icône sans texte propre n'en a pas : chaque navigateur
  en synthétise une à sa façon, d'où des rangées plus hautes et des pastilles
  décalées ici et pas là. La rangée est devenue un conteneur flex : sa géométrie
  ne dépend plus du moteur de rendu.

## [2.7.5] — 2026-09-10

### Ajouté
- **Les entonnoirs « Statut » et « Campagnes » dans le ciblage d'une campagne**
  (`?p=campagne_form`), et l'option **« Aucun tag »** dans celui des tags — les
  trois manquaient par rapport à `?p=structures`. « Aucune campagne » permet de
  composer un démarchage sur ce qui n'a encore jamais été approché ; cochée avec
  des campagnes, elle les rejoint (OU) au lieu de les annuler. Le filtre de
  statut ne propose que les statuts contactables : un ciblage ne sort jamais de
  ceux-là, et offrir « Inactif » aurait été offrir un filtre sans résultat.

### Corrigé
- **L'icône d'un projet flottait au milieu de son nom** quand celui-ci passait
  sur deux lignes (`?p=campagnes`, et la carte de `?p=campagne`) : elle
  accompagne maintenant la première ligne. Les noms qui tiennent sur une ligne
  ne bougent pas.

### Modifié
- **Une période d'un seul mois s'écrit sans tiret** sur la fiche d'une
  structure : « Juillet » et non « Juillet – Juillet » ni « Juillet – — ». Un
  festival qui tient sur trois jours a le même mois en début et en fin de
  réalisation — le tiret laissait croire à une plage.
- **Les campagnes en cours ressortent en teal** dans la colonne « Campagnes »
  de `?p=structures`. Dans une file de pastilles, c'est celle-là qui appelle du
  travail ; les autres restent au ton neutre. Même règle qu'ailleurs : une
  campagne entièrement démarchée est terminée, même avant sa date de fin.

## [2.7.4] — 2026-09-10

### Ajouté
- **Ajouter une structure à une campagne en la cherchant par son nom**
  (`?p=campagne_form`, au bout de la rangée d'entonnoirs). Une salle dont on se
  souvient au dernier moment n'a pas forcément de critère commun avec le reste
  du ciblage : plutôt que de chercher le filtre qui la fait apparaître, on tape
  son nom. Elle rejoint le tableau à sa place alphabétique, cochée, et reste là
  quand on change de filtre.
- **Les campagnes des structures liées, sur la fiche d'une structure.** Le cadre
  « Campagnes » montre désormais, sous un intertitre « Structures liées », les
  campagnes qui visent son organisateur ou les salles et festivals qu'elle
  organise — comme le font déjà ses contacts et ses événements. En lecture
  seule : la réponse qu'on y lit appartient à l'autre structure, et c'est depuis
  sa fiche qu'elle se change.

### Supprimé
- **Le bouton « délier » de `?p=campagne`.** Composer la sélection se fait sur
  `?p=campagne_form`, où l'on décoche — et désormais où l'on ajoute. Cette
  page-là sert à démarcher, pas à refaire la liste.

### Modifié
- **Le médaillon de la carte « Campagnes » compte ce qui reste à faire**, et
  non plus les campagnes ouvertes : « 95 à contacter » plutôt que « 2 en
  cours ». Savoir qu'il y a deux campagnes en cours n'apprenait rien tant qu'on
  ignorait s'il y restait trois structures ou trois cents. C'est le même « à
  contacter » que le dernier segment des barres d'avancement, sommé sur toutes
  les campagnes ouvertes — pas seulement sur les neuf que la carte montre.
- **Les icônes de projet de cette même carte passent de 22 à 30 px**, la taille
  qu'elles ont dans `?p=campagnes` : c'est la même icône pour le même projet,
  elle se reconnaît maintenant pareil d'un écran à l'autre.

## [2.7.3] — 2026-09-10

### Ajouté
- **Retirer une structure d'une campagne depuis son suivi** : une icône « délier »
  en fin de ligne, à côté des actions de démarchage. On délie, on ne supprime
  rien — la structure et son historique restent. La réponse notée, elle, part
  avec le lien qui la portait : le retrait est donc confirmé.

### Modifié
- **La liste des campagnes est rangée en trois tranches** — en cours, à venir,
  passées — séparées comme les mois le sont dans les factures ou les
  événements. Une tranche sans campagne ne laisse pas de séparateur derrière
  elle. « En retard » figure avec « en cours » : il y reste des structures à
  contacter.
- **Les campagnes à venir se lisent de la plus proche à la plus lointaine**,
  dans la liste comme sur le tableau de bord. Partout ailleurs c'est la plus
  récente qui ouvre la marche, ce qui, pour ce qui n'a pas encore commencé,
  mettait l'échéance la plus lointaine en tête — et la faisait passer devant
  celles qui arrivent dans les neuf lignes de la carte du tableau de bord.
- **« Étiquette » devient « tag » partout dans l'interface.** L'onglet des
  paramètres, la colonne et le filtre de `?p=structures`, la fiche d'une
  structure, les actions de masse, le ciblage des envois groupés, l'export et
  la fusion employaient les deux mots pour la même chose. Les entrées
  d'historique déjà écrites restent en base telles quelles — c'est leur lecture
  qui les harmonise.

### Corrigé
- **Un liseré fantôme autour de la pastille d'état d'une campagne.** Elle était
  posée DANS le titre de page, dont le texte est peint en dégradé
  (`background-clip: text`) : le fond propre d'un élément niché là dépend du
  moteur de rendu. Elle est passée à côté du titre, dans la rangée prévue pour
  ça — et s'y centre au lieu de s'asseoir sur la ligne de base.
- **Une campagne « En retard » portait une pastille violette**, celle par
  défaut : la classe `err-badge` que lui donnaient la liste, la fiche et le
  tableau de bord n'existait pas dans la feuille de style.

## [2.7.2] — 2026-09-10

### Corrigé
- **Appliquer un filtre effaçait encore la saisie d'une campagne neuve.** Les
  champs voyageaient bien avec les filtres depuis 2.7.1, mais avec les valeurs
  que le SERVEUR connaissait au moment du rendu : ce qu'on venait de taper sans
  l'avoir enregistré n'en faisait pas partie. Le panneau recopie désormais l'état
  réel du formulaire au moment de l'envoi.
- **Les boutons d'une entrée d'historique passaient sous son contenu.** La place
  réservée à leur gauche (34 px en lecture, 76 px en édition) était plus étroite
  que les boutons eux-mêmes (41 et 88 px) : le texte les frôlait de quelques
  pixels.
- **Le lien retour d'une structure ouverte depuis une campagne** ramenait à la
  liste des structures — où l'on n'était pas passé. Il ramène maintenant à la
  campagne, et la nomme.

### Modifié
- **Seul le nom d'une campagne en cours garde la couleur d'accent**, dans la
  liste des campagnes comme sur le tableau de bord : gras et teal tant qu'il
  reste du travail, encre pour ce qui est à venir, en retard ou terminé. Dans la
  liste, le nom reste un lien — il n'appelle simplement plus.

## [2.7.1] — 2026-09-10

### Corrigé
- **Choisir un filtre dans le formulaire d'une campagne effaçait ce qu'on venait
  d'y écrire** — nom, projet, dates. Les filtres rechargent la page (ils ne
  doivent rien enregistrer), et la saisie en cours ne voyageait pas avec eux :
  elle repartait donc de la base, ou de rien pour une nouvelle campagne. Elle est
  maintenant reportée dans chaque panneau de filtre et relue au retour.
- **Le projet n'était pas enregistré quand on modifiait une prise de contact**
  dans l'historique détaillé d'une structure : le menu était bien là, la
  sélection partait bien en POST, personne ne l'écrivait — l'entrée gardait ses
  projets d'origine. C'est par eux qu'un contact compte dans une campagne : les
  oublier faussait une jauge.
- **Un menu déroulant s'ouvre vers le haut quand il ne tient pas en dessous.**
  Sur la dernière ligne d'un tableau, le menu des projets s'ouvrait sous le bas
  de la fenêtre et son contenu restait invisible. Le sens est maintenant décidé à
  l'ouverture, en comparant la place disponible de part et d'autre.
- **Le menu « Projet » continuait d'annoncer « Aucun projet »** après qu'on en
  eut coché un, et jusqu'à l'enregistrement : son bouton était écrit par le
  serveur au rendu, jamais remis à jour ensuite. Il se renomme désormais à chaque
  case cochée, selon la même règle qu'au rendu — les deux premiers noms, puis
  « +N ». Vaut pour tous les menus de ce type : fenêtre « Contacter », note
  d'historique, modèles de message.

## [2.7.0] — 2026-09-10

### Modifié
- **Le tableau de bord montre les campagnes** à la place de la carte « Suivi du
  booking », qui donnait la répartition d'UNE étiquette par ancienneté de
  contact. Neuf campagnes au plus, les plus urgentes d'abord : en retard, puis
  en cours, puis à venir, les terminées en dernier — et seulement ce qui tient
  dans la carte. Chacune avec l'icône de son projet, sa barre d'avancement en
  quatre segments — ou son état, quand une barre n'aurait rien à dire : sur une
  campagne pas encore commencée, en retard ou terminée, c'est l'état qui est
  l'information, et les deux colonnes n'en font donc qu'une. Le choix d'étiquette suivie et sa mémorisation
  par compte disparaissent avec l'ancienne carte.

### Ajouté
- **Une icône par spectacle** (Événements → Spectacles). On choisit une image,
  on la cadre sur place — le même cadreur que la photo d'un employé —, et elle
  remplace la pastille d'initiales partout où le spectacle apparaît, à commencer
  par la colonne « Projet » des campagnes : dans une liste, une image se
  reconnaît plus vite qu'un nom. Sans icône, la pastille garde les initiales et
  sa couleur dérivée du nom. Le recadrage se fait dans le navigateur ; le
  serveur revalide la vignette comme un vrai fichier avant de l'écrire.
- **Les campagnes de démarchage (Booking → Campagnes).** Une campagne est une
  sélection de structures à contacter pour un ou plusieurs projets, entre deux
  dates. On la compose avec les mêmes filtres que la liste des structures, puis
  on décoche à la main ce qu'on n'y veut pas — le ciblage propose, il ne décide
  pas. La liste des campagnes montre pour chacune son projet et sa jauge
  « contactées / à contacter » — la même barre en quatre segments que la carte,
  au survol de laquelle le détail s'affiche ; en ouvrant l'une d'elles, une carte de tête
  porte l'icône de son projet en grand, le compte des structures contactées en
  gros, et une barre en quatre segments — intéressé, pas intéressé, contactées
  sans réponse, reste à contacter — qui dit d'un coup d'œil non seulement où en
  est le démarchage, mais ce qu'on a obtenu. Noter une réponse dans la liste met
  la barre et ses nombres à jour sur-le-champ : ils décrivent cette liste, ils ne
  peuvent pas la contredire jusqu'au prochain rechargement. On démarche ensuite ligne à ligne, la fenêtre
  « Contacter » s'ouvrant sur la campagne elle-même, projets déjà cochés, sans
  passer par la fiche de chaque structure. Une prise de contact compte pour la
  campagne dès lors qu'elle porte l'un de ses projets, qu'elle soit partie par
  e-mail ou notée à la main après un appel. Avant la date de début rien ne part
  (« À venir ») ; passée la date de fin sans avoir tout contacté, la campagne
  est signalée « En retard ».
- **Chercher et filtrer dans les campagnes** : un champ de recherche sur le nom
  et le projet, et trois filtres de colonne — Projet, Période (par année, une
  campagne à cheval sur deux ans figurant dans les deux) et État. Mêmes
  composants et mêmes conventions que la liste des structures : les filtres sont
  mémorisés d'une visite à l'autre, la recherche ne l'est jamais.
- **La liste des structures d'une campagne se cherche et se filtre** — la
  recherche (nom, ville, catégorie, étiquette) filtre les lignes affichées sans
  quitter la page, et les entonnoirs sont ceux de la liste des structures :
  statut, pays, département/canton, catégorie, étiquettes, événements liés,
  dernier contact, modification — plus un filtre propre à la campagne, la
  **réponse reçue**. Ces filtres ont leur mémoire à eux : filtrer une campagne
  ne change pas ce que la liste des structures affichera ensuite, et aucun
  statut n'y est masqué par défaut (une structure retenue reste visible même
  devenue « ne pas contacter »). La jauge et l'état continuent de décrire la
  campagne entière, jamais l'écran filtré.
- **Le tableau des structures est désormais le même partout** : la sélection
  d'une campagne et son suivi montrent les colonnes de la liste des structures
  (statut, structures liées, ville et drapeau, catégorie, étiquettes, dernier
  contact, factures, événements, modification), parce que c'est littéralement le
  même code — `views/_structures_table.php`. On choisit et on démarche dans la
  liste qu'on a l'habitude de lire.
- **Une colonne « Campagnes » dans la liste des structures**, à droite des tags :
  elle montre les campagnes où figure chaque structure, se filtre comme les
  autres colonnes — avec, comme le filtre des tags, une valeur « Aucune » pour
  retrouver ce qui n'a encore été rangé nulle part —, et permet d'ajouter la structure à une campagne ou de l'en
  retirer sans quitter la liste — même geste et même mécanique que les tags. Le retrait est confirmé, lui : il efface la réponse notée pour
  cette campagne, puisque c'est la ligne campagne↔structure qui la porte.
- **L'onglet « Étiquettes » des paramètres s'appelle « Tags »**, comme la colonne
  et le filtre de la liste des structures — une seule chose, un seul mot.
- **La fiche d'une structure se lit d'une pièce.** Les dates de synthèse — connu
  via, dernier contact, dernière modification, création ou import — quittent leur
  carte « Historique » pour rejoindre « Informations générales » : c'est la même
  fiche, elle se lit d'un bloc et se modifie d'un seul crayon. Le flux des notes
  reste dans « Historique détaillé », en pleine largeur. La carte « Campagnes »
  passe à droite, sous l'emplacement.
- **Les campagnes d'une structure, sur sa fiche** : un cadre « Campagnes » liste
  celles où elle a été retenue, avec le projet, la période et la réponse reçue.
  On l'y ajoute à une campagne existante, et chaque ligne se lit avant de se
  modifier — la réponse tient en une icône, un crayon en fin de ligne ouvre ce
  qui change : le choix de la réponse, le retrait de la campagne, et de quoi
  refermer.
- **Marquer une structure comme contactée à la main, depuis la campagne.** Tout
  démarchage ne part pas de l'application : un appel, une rencontre, un message
  envoyé depuis sa propre boîte se consignent en deux champs — la date et ce qui
  s'est passé — et comptent pour la campagne comme un e-mail envoyé d'ici,
  puisque l'entrée écrite dans l'historique de la structure porte les projets de
  la campagne.
- **La réponse reçue, notée sur chaque ligne d'une campagne** : aucune, pas
  intéressé, intéressé. Trois icônes, un clic, rien à enregistrer. La réponse
  appartient à la campagne et non à la structure — la même salle peut décliner
  une tournée et prendre la suivante.
- **Le projet concerné par une prise de contact.** La fenêtre « Contacter », les
  notes d'historique d'une structure et les modèles de message portent
  désormais un menu « Projet » à cocher. C'est lui qui rattache un contact à une
  campagne ; un modèle peut pré-cocher ses projets.
- **La version de SQLite dans Paramètres → Serveur.** C'est elle qui décide de
  ce que le serveur sait faire, et deux écarts entre le poste de développement
  et l'hébergement ont déjà coûté une correction en production. En dessous de
  3.35, l'écran le signale et explique la conséquence : le retrait d'une
  colonne (`DROP COLUMN`) n'y est pas possible, les migrations concernées
  laissent la colonne en place, sans conséquence pour l'application.

## [2.6.4] — 2026-09-08

### Corrigé
- **L'aperçu de l'export SUISA échouait en production** (« Une erreur est
  survenue »). Le choix du contact d'une structure passait par un sous-select
  dans une clause `JOIN … ON` qui y référençait l'alias d'une autre table
  jointe : la version de SQLite de l'hébergement ne le permet pas et refusait
  la requête avant même de l'exécuter. Cette sélection se fait désormais en
  PHP, en trois requêtes portables — l'export produit exactement le même
  fichier. Voir `docs/DECISIONS.md § Le SQLite d'un hébergement mutualisé`.

## [2.6.3] — 2026-09-08

### Ajouté
- **L'export SUISA s'ouvre d'abord en aperçu.** Le bouton de la liste des
  événements — désormais une icône d'œil — affiche le tableau exact qui partira
  dans le fichier, avec le nombre d'événements concernés. Sa barre d'outils
  porte « Télécharger en CSV » et « Copier » — ce dernier met le tableau dans
  le presse-papiers, collable tel quel dans un tableur. C'est la fenêtre
  d'aperçu déjà utilisée par les fiches de salaire, les certificats et les
  bilans : rien de spécifique n'a été écrit pour elle. Cette fenêtre connaît
  désormais **deux formats** — « A4 » par défaut, pour un document destiné au
  papier (facture, fiche de salaire, certificat, bilan), et « ajusté », qui
  prend la largeur disponible et la seule hauteur de son contenu, pour ce qui
  n'est pas une feuille.

### Modifié
- **Les coordonnées d'une structure vivent désormais uniquement dans ses
  contacts.** Trois colonnes (`email`, `telephone`, `personne_contact`) en
  portaient encore d'anciennes valeurs : invisibles sur la fiche depuis
  l'arrivée de la carte « Contacts », mais toujours inscriptibles par les
  formulaires de création rapide — on pouvait donc saisir des coordonnées qui
  devenaient aussitôt inaccessibles. Ces formulaires (nouvelle structure d'un
  événement, nouveau débiteur d'une facture) créent maintenant un **contact**,
  avec prénom et nom séparés. Les valeurs existantes ont été reprises en
  contacts pour les structures qui n'en avaient aucun, puis les colonnes ont
  été retirées.

### Corrigé
- **L'export SUISA reprend le contact de la structure mère** quand la salle
  n'en a aucun : c'est souvent l'association organisatrice qui porte
  l'interlocuteur. Un contact de la structure elle-même passe toujours avant,
  même s'il n'est pas coché « administration ».

## [2.6.2] — 2026-09-08

### Ajouté
- **La date de dernière connexion de chaque compte** (Paramètres →
  Utilisateurs), enregistrée à chaque connexion réussie. Les comptes existants
  affichent « jamais » jusqu'à leur prochaine connexion : rien ne permet de
  reconstituer une date qui n'a jamais été notée.
- **Le prénom, le nom et l'adresse e-mail d'un compte se modifient** depuis
  cette page, ce qui n'était possible que par son titulaire depuis « Mon
  compte ». Changer l'adresse invalide les liens de réinitialisation encore en
  attente, qui avaient été envoyés à l'ancienne.

### Modifié
- **La page des comptes se lit avant de se modifier.** Le champ de
  réinitialisation du mot de passe était ouvert en permanence sur chaque
  ligne ; il n'y a plus aucun champ modifiable tant qu'on n'a pas cliqué sur
  le crayon, comme partout ailleurs dans l'application. L'édition déplie une
  ligne — elle remplace la ligne de lecture — qui réunit prénom, nom, adresse,
  mot de passe et droits, avec un seul enregistrement ; un mot de passe laissé
  vide reste inchangé. **Les droits ne se modifient plus d'un clic sur la ligne
  de lecture** : ils s'y lisent, une icône par module, et leurs interrupteurs
  n'apparaissent qu'en édition, chacun restant dans la colonne de son module.
  La ligne montre l'identité du compte avec son adresse en dessous.

### Corrigé
- **L'export SUISA sortait sans les coordonnées de la personne à contacter**
  (e-mail, téléphone, nom) même lorsqu'elles étaient renseignées. Il lisait les
  champs de la structure, alors que ces informations vivent dans ses
  **contacts**. Il prend maintenant le contact coché « administration », sinon
  le premier contact actif — et retombe sur les champs de la structure pour les
  fiches anciennes qui les portent encore.

## [2.6.1] — 2026-09-08

### Ajouté
- **Un filtre sur la colonne « Montant » des écritures** (`?p=compta_ecritures`),
  comme sur Date, Compte, Catégorie et Axe : crédit, débit, ou les deux. Les deux
  options se partagent toute la liste — une écriture à zéro compte comme un
  crédit —, si bien que tout cocher revient à ne rien filtrer.

### Modifié
- **La structure « à facturer » d'un événement se marque avec l'icône de
  facture**, celle des factures dans tout le reste de l'application, au lieu
  d'une étoile qui ne disait pas de quoi il s'agissait.

### Corrigé
- **La jauge d'une structure s'affichait comme un encadrement.** « Jauge min »
  et « Jauge max » sont la plus petite et la plus grande jauge d'une structure,
  qui peut avoir plusieurs salles — pas les bornes d'un intervalle. Une salle
  unique n'en renseigne qu'une, et la fiche affichait alors « ≥ 200 », ce qui
  laissait croire à une jauge inconnue supérieure à 200. Elle affiche
  maintenant simplement « 200 ». Les deux champs sont renommés « Plus petite
  jauge » et « Plus grande jauge », avec un mot d'explication sous eux, et une
  saisie inversée est remise dans l'ordre à l'affichage au lieu de sortir
  « 550 – 80 ».
- **L'export SUISA sortait sans les coordonnées de l'organisateur** (adresse,
  NPA, localité, e-mail, téléphone, personne de contact) pour une bonne part
  des événements. L'export lisait l'organisateur dans une colonne miroir que
  l'application ne remplit qu'à partir de la structure cochée « à facturer » —
  or ce marquage est facultatif. Un événement dont l'organisateur était
  pourtant renseigné ressortait donc avec toutes ces colonnes vides. L'export
  résout maintenant l'organisateur directement depuis les structures liées à
  l'événement, en gardant la même priorité : la structure « à facturer »
  d'abord, sinon la première structure liée.

## [2.6.0] — 2026-09-06

### Ajouté
- **« J'ai oublié mon mot de passe »**, depuis l'écran de connexion. On saisit
  l'adresse de son compte et l'on reçoit par e-mail un lien à usage unique,
  valable une heure, qui mène au choix d'un nouveau mot de passe. L'écran
  répond la même chose que le compte existe ou non — il ne dit pas quelles
  adresses ont un compte —, la base ne garde que l'empreinte du jeton (jamais
  le jeton, ni dans le journal d'e-mails), une nouvelle demande annule la
  précédente, et cinq demandes par heure au plus, par IP et par compte. Ce
  compteur est séparé de l'anti-force-brute de la connexion : demander une
  réinitialisation ne peut pas enfermer quelqu'un dehors. En production,
  définissez `APP_URL` dans `lib/config.local.php` pour que le lien ne dépende
  pas de l'en-tête `Host` de la requête.
- **Les lignes du décompte de salaire sont configurables.** Les quinze lignes
  jusqu'ici écrites en dur (AVS, AC, A.mat, LAA, LPP, impôt à la source et les
  neuf charges patronales) vivent désormais dans **Paramètres → Taux → Lignes
  du décompte**, une page unique qui a absorbé l'ancienne « grille de taux » :
  les lignes et ce que chacune prélève pour l'année choisie s'y lisent et s'y
  règlent ensemble, en deux parties — déductions employé, charges patronales.
  On peut ajouter une ligne, la renommer, la réordonner en la glissant ou
  l'éteindre d'un interrupteur, pour une paie d'un autre canton ou d'une autre
  caisse — mêmes gestes que les axes analytiques et les pays. La liste
  s'affiche en lecture ; le crayon ouvre l'édition d'une ligne, seul endroit
  d'où se modifient son taux, ses paliers d'âge, l'option « masquer à 0 » et sa
  suppression. Chaque poste déclare sa nature, son mode de calcul, sa base, la
  case du certificat de salaire qu'il alimente et son regroupement comptable —
  de sorte qu'une ligne ajoutée n'échappe ni au formulaire officiel ni aux
  récapitulatifs.
- **LPP par tranche d'âge et salaire coordonné.** Un poste peut être calculé
  par barème d'âge : les tranches, leurs taux et l'âge de référence (âge
  atteint dans l'année, ou âge révolu au mois de la fiche) sont saisis par
  l'employeur, année par année. La base d'un poste peut être le **salaire
  coordonné** — déduction de coordination et plafond, en francs par an, tous
  deux à 0 par défaut, auquel cas le coordonné vaut le brut.
- **Recalcul explicite de fiches déjà enregistrées** (`?p=fiches_recalcul`).
  Une fiche fige ses montants et ses taux à sa création : changer un taux n'a
  jamais réécrit le passé, et cela ne change pas. La nouvelle page liste, pour
  l'année choisie, les seules fiches dont les montants changeraient, avec
  l'avant et l'après côte à côte et le nombre de fiches concernées ; les fiches
  déjà payées ne sont pas cochées par défaut, et la base est sauvegardée
  automatiquement juste avant l'écriture.

### Corrigé
- **Les interrupteurs des listes n'étaient pas alignés sur leur ligne.** Étant
  des `<label>`, ils héritaient dans une carte de formulaire des 16 px de marge
  basse des libellés : leur boîte faisait 33 px pour 17 px visibles, ce qui les
  poussait en haut de leur cellule. Visible sur les axes analytiques et les
  règles de lettrage comme sur la nouvelle page des lignes du décompte.

### Modifié
- **Le recalcul ne réécrit que l'année prévisualisée.** Le lot envoyé est
  borné à l'année affichée : ce que l'aperçu a montré est exactement ce qui
  est écrit.
- **Le code d'une ligne suit désormais sa nature.** C'est le préfixe `emp_`
  qui désigne la colonne visée : une charge patronale nommée « caf » aurait
  écrit dans la colonne des déductions employé, et inversement. Le code est
  aligné à la création (`emp_` ajouté pour une charge, retiré pour une
  déduction), ce qui ferme la collision.
- **Un code déjà pris ne se perd plus en silence** : l'écran l'annonce au
  lieu d'afficher « Enregistré » sans avoir rien créé.
- **Une fiche fige aussi le libellé de chacune de ses lignes.** L'écran,
  l'impression, l'e-mail, le certificat de salaire et les agrégats analytiques
  lisent cette copie : renommer ou désactiver un poste ne modifie plus rien à
  une fiche de 2024. Les montants existants sont inchangés — 53 rendus de
  fiches et de certificats, 24 rendus de certificats et de pages analytiques,
  et les 38 fiches recalculées donnent exactement les mêmes valeurs qu'avant.

## [2.5.2] — 2026-09-02

### Corrigé
- **Le bouton « retirer tous les filtres » manquait sur ?p=structures à
  l'ouverture.** Il était masqué tant que le filtre de statut valait son défaut
  — or ce défaut *est* un filtre : il masque les structures inactives et celles
  à ne pas contacter. Le bouton n'apparaissait donc jamais dans l'état où l'on
  avait justement besoin de lui. Il est là dès l'ouverture, et disparaît après
  le clic, quand plus rien n'est filtré.

## [2.5.1] — 2026-09-02

### Corrigé
- **Impossible de taper une espace dans le champ « nouvelle étiquette »**
  (?p=structures) : la frappe naviguait vers la fiche de la structure, et les
  étiquettes en deux mots étaient donc inatteignables. Le gestionnaire clavier
  des lignes cliquables ne faisait aucune exclusion, alors que celui du clic
  écartait déjà les champs et les formulaires de la ligne ; il ne s'active plus
  que si la ligne elle-même a le focus. Le correctif vaut pour **toutes** les
  listes à lignes cliquables, pas seulement les étiquettes.

### Ajouté
- **Écrire à un contact de la structure mère depuis une structure fille.**
  Une salle rattachée à un festival, une antenne rattachée à sa faîtière :
  l'interlocuteur n'est souvent pas sur la fiche fille, et il fallait changer de
  page pour lui écrire — quand le bouton « Contacter » n'était pas simplement
  désactivé faute de contact propre, ce qui est le cas de trois structures de la
  base. Les contacts de l'organisatrice complètent désormais la liste des
  destinataires, chacun portant le nom de son organisation d'origine : on ne peut
  pas écrire à quelqu'un d'ailleurs sans le voir. Un seul niveau — la mère, pas
  la grand-mère. La revalidation à l'envoi suit la même règle.
- **Bouton « retirer tous les filtres »** (entonnoir barré) dans la marge gauche
  de la ligne de titres des cinq listes filtrables : structures, événements,
  factures, écritures, fiches. Il n'apparaît que si quelque chose est
  effectivement filtré — un bouton qui ne ferait rien serait du bruit dans un
  en-tête déjà chargé d'entonnoirs. À gauche et non à droite, où l'ascenseur de
  la page pouvait le recouvrir ; sur les listes à cases à cocher, la colonne
  s'élargit en-tête **et** corps pour que les cases restent alignées. La
  recherche texte survit : l'entonnoir parle des filtres, pas de ce qu'on a tapé.

## [2.5.0] — 2026-09-02

Les écrans de listes deviennent lisibles, et une fiche de salaire se rapproche
de l'écriture bancaire qui l'a payée.

### Ajouté
- **Pastille d'identité des employés** (migration 78). Initiales sur une couleur
  **déduite du nom** : stable d'un écran et d'une session à l'autre, donc utile
  sans que personne ait rien à régler. C'est le point d'accroche qui manquait en
  début de ligne — une liste de trente fiches obligeait à *lire* chaque nom pour
  repérer le sien. La couleur se change dans une palette de huit, ou se remplace
  par une **photo recadrée** depuis la page de l'employé. Affichée dans la liste
  des employés et dans celle des fiches.
- **Filtre « Actif / Inactif » sur la liste des employés**, dans l'entonnoir de
  la colonne « Nom », avec les actifs seuls par défaut : c'est la liste dont on
  se sert, et les anciens employés attendent derrière le filtre plutôt que de
  disparaître.
- **Rapprochement d'une fiche de salaire et d'une écriture bancaire**
  (migration 79) : le pendant exact de ce que fait déjà la facture. Le champ vit
  dans le formulaire « Date de paiement », parce que c'est le même geste —
  constater le versement. Choisir une écriture reporte sa date, et la case
  « Montant exact » pré-filtre sur le net à payer. Les candidates sont les
  **débits** : une facture encaisse, un salaire décaisse. Le lien est écrit des
  deux côtés dans la même transaction, et la liste des écritures affiche une
  icône de retour vers la fiche.

### Modifié
- **La liste des fiches passe de onze à huit colonnes.** Charges sociales, impôt
  à la source et charges patronales la quittent : onze colonnes de même poids
  visuel ne se lisaient plus, et ce détail se consulte sur la fiche elle-même ou
  dans « Cotisations ». Les zéros deviennent un tiret pâle — ce qui vaut zéro
  cessait rarement de peser autant qu'un montant. Les axes analytiques passent
  en étiquettes.
- **Le champ de recherche d'écriture est désormais partagé** entre la facture et
  la fiche de salaire (`lassoInitRechercheEcriture`) : le même geste des deux
  côtés, un seul code plutôt qu'une copie.

### Technique
- **Cropper.js 1.6.2** (MIT) embarqué dans `assets/vendor/cropperjs/`, chargé sur
  la seule page qui recadre une image. Le navigateur produit une vignette carrée
  de 256 px ; le serveur la revalide comme un upload de fichier
  (`getimagesizefromstring()`, formats en liste blanche, 2 Mo max) — un data URI
  reste une entrée utilisateur, et rien n'oblige un client à passer par notre
  formulaire. Dérogation notée dans `CLAUDE.md`.

## [2.4.4] — 2026-09-01

Lisibilité du tableau de bord, et l'outil qui manquait pour rattraper les
écritures importées avant la 2.4.3.

### Modifié
- **« Salaires à verser » et « Factures émises » s'arrêtent à cinq lignes**,
  suivies d'un « et X autres » qui ouvre la liste complète. Les cartes ne
  s'étirent plus au rythme des données, ce qui rééquilibre les colonnes. La
  mention « (13 fiches) » après le total disparaît : la nouvelle ligne dit déjà
  ce qui n'est pas montré. Le lien des factures ouvre **exactement** les mêmes
  lignes que la carte — « en retard » est dérivé de la date, jamais stocké, donc
  le filtre `emise` les recouvre toutes.
- **L'étiquette « Émise » / « En retard » quitte la carte des factures** : elle
  répétait en mots ce que la couleur dit déjà, dans une carte où la place est
  comptée. Trois degrés, portés par l'échéance **et** le montant pour que la
  ligne se lise d'un bloc : à échoir (encre), échue depuis moins d'un mois
  (ambre), au-delà (rouge). Un vrai mois calendaire, pas trente jours. Une
  infobulle nomme l'état, une information portée par la seule couleur étant
  invisible pour qui la distingue mal.
- **Suivi du booking : l'ambre passe de « moins de 3 ans » à « plus de 3 ans ou
  jamais ».** Il est ainsi réservé à la seule bande qui appelle une action, et
  s'accorde avec le médaillon « à contacter » de la même carte, qui compte
  précisément cette bande. « Moins de 3 ans » passe en gris : c'est ancien, mais
  ça n'alerte pas.
- **Totaux des deux cartes à l'encre.** L'ambre signale ce qui attend une
  action ; un total n'est pas une alerte.

### Ajouté
- **`scripts/maj_contreparties.php`** : rejoue la déduction de contre-partie sur
  les écritures déjà importées, sans les réimporter. Les corrections d'import de
  la 2.4.3 ne valaient que pour les imports suivants, et réimporter le même
  relevé ne suffit pas — les écritures sont reconnues comme doublons et laissées
  telles quelles ; il aurait fallu supprimer l'import puis le refaire, au prix du
  lettrage. Dry-run par défaut ; avec `--appliquer`, sauvegarde de la base puis
  écriture de `tiers` et `tiers_source` **seulement**, jamais d'une contre-partie
  déjà renseignée. Idempotent, et il signale les frais bancaires laissés de côté
  faute d'établissement renseigné sur le compte.

## [2.4.3] — 2026-09-01

Une passe sur l'import des relevés bancaires, qui laissait tomber en silence la
moitié de ce que les fichiers contiennent, et sur la lisibilité du tableau de
bord.

### Corrigé
- **Import camt.053 : la contre-partie n'était plus lue depuis des mois.** À
  partir du schéma 001.06, le nom du débiteur/créancier descend d'un cran
  (`Dbtr/Pty/Nm` au lieu de `Dbtr/Nm`) ; le parseur ne connaissait que l'ancien
  emplacement et ressortait un champ vide, sans la moindre erreur. L'import se
  rabattait alors sur la reconnaissance par expression régulière taillée pour le
  CSV PostFinance, qui rendait le nom en capitales quand elle le trouvait — et
  inventait des contre-parties absurdes quand elle ne le trouvait pas (un achat
  par carte s'était vu attribuer « MONTANT DANS LA MONNAIE DU »). Les deux
  emplacements sont désormais lus, l'ancien schéma reste couvert, et ce repli ne
  s'applique plus jamais à une ligne camt.
- **Import camt.053 : la moitié de la communication partait à la poubelle.**
  `Ustrd` (message libre) et `Strd/AddtlRmtInf` (complément structuré) sont
  **complémentaires**, pas alternatifs — une même écriture peut porter « 2026-10 »
  dans l'un et « Frais de booking » dans l'autre. Le second n'était lu qu'à
  défaut du premier. Les deux sont maintenant réunis, sans doublon, et les
  marqueurs techniques (`?REJECT?`, `?ERROR?`) écartés.
- **Import camt.053 : les lots étaient aplatis.** Une écriture regroupant
  plusieurs transactions (`Btch/NbOfTxs` > 1, fréquent pour les encaissements QR)
  n'en produisait qu'une seule ligne, impossible à lettrer. Chaque transaction
  donne désormais sa propre écriture, avec son montant, son donneur d'ordre et sa
  référence — sans que les champs d'une transaction ne fuient sur ses voisines.
- **Filtre « villes non localisées » : les villes accentuées y figuraient
  toutes.** La clé du cache de géocodage replie les accents depuis la
  migration 65, mais le fragment SQL du filtre était resté en simples
  minuscules : « genève » ne retrouvait jamais « geneve ». Mesuré sur la base :
  57 structures annoncées « jamais géolocalisées » alors qu'elles l'étaient,
  Genève et Mâcon en tête. Même défaut sur la liste des villes à géocoder, qui
  faisait réinterroger Nominatim inutilement à chaque passe.
- **Résumé d'une écriture : les frais étaient pris pour le marchand.** Sur un
  achat par carte, la règle prenait toute la fin de ligne comme nom du
  commerçant — vrai dans le CSV, faux en camt où la banque intercale le change,
  les frais et le numéro de carte. La colonne affichait « Montant Dans La Monnaie
  Du Compte 6.18 1.5% Frais De Traitement… » au lieu de « Paypal *Facebook ».
- **Graphique « Évolution financière » illisible en thème sombre.** Grille,
  libellés d'axes et ligne du zéro étaient codés en dur dans le SVG : en sombre,
  les libellés tombaient à 3.54:1 (sous le seuil AA) et la grille, presque
  blanche, passait devant les courbes. Ils suivent maintenant les jetons du
  thème — 6.26:1 — sans rien changer en thème clair.
- **Annuler un import affichait « \n » en toutes lettres** dans sa demande de
  confirmation.
- **Frais bancaires : le libellé noyait le seul mot utile.** « NUMÉRO DE COMPTE
  D'ORIGINE : CH… » n'est que le compte débité, déjà en colonne « Compte ».

### Ajouté
- **Colonne « Contre-partie » dans les écritures**, en petit et en gris, et une
  ligne de détail sous le texte pour la communication. L'ordre de lecture devient
  quand · quel compte · **qui** · quoi · combien. Rien n'y est répété : ce qui
  figure déjà dans le texte n'est pas réaffiché. La recherche porte désormais
  aussi sur la contre-partie et la communication, sans quoi un nom visible à
  l'écran serait resté introuvable.
- **Champs structurés du relevé conservés** (migration 75) : référence QR (QRR)
  ou créancier (SCOR), IBAN de la contre-partie, référence bancaire unique et
  nature de l'opération (`PMNT/RCDT/ATXN`, `ACMT/ADOP/CHRG`…). La référence
  bancaire donne un **dédoublonnage exact** via un index unique partiel, sans
  toucher au `hash` existant — vérifié : les écritures déjà importées ne
  reviennent pas en doublon.
- **Provenance de la contre-partie** (migration 76, `ecritures.tiers_source`).
  Le champ mélangeait ce que le relevé déclare et ce qu'on devine de son
  libellé, sans qu'on puisse les distinguer après coup — alors que les autres
  colonnes du groupe sont de purs miroirs du fichier. Quatre origines :
  `camt` (champ structuré), `csv` (libellé d'un export PostFinance), `texte`
  (déduit du libellé d'un relevé ISO) et `compte` (établissement du compte).
  L'infobulle de la colonne le dit en clair.
- **Contre-partie des achats par carte.** La norme ne donne jamais le
  commerçant — la contre-partie d'un paiement par carte y est l'acquéreur — mais
  il figure dans le libellé. Motif étroit et testé, restreint à ce cas, et non
  la reconnaissance générique qui avait montré ses limites.
- **Champ « Banque » sur un compte bancaire** (migration 77) : les frais de
  tenue de compte n'ont aucune contre-partie dans le relevé alors qu'ils sont
  bien versés à la banque, et aucun libellé ne la nomme de façon fiable. Il sert
  aussi de repli à l'établissement que certains relevés déclarent eux-mêmes
  (`Acct/Svcr`), qui prime toujours.
- **Médaillons d'état sur les cartes du tableau de bord** : ce qu'il reste à
  faire, en couleur, avec le lien vers la liste correspondante. Une fiche de
  salaire du mois M se verse pendant M+1 (« à faire ») et n'est « en retard »
  qu'à partir de M+2 ; les factures échues et les déclarations SUISA suivent la
  même logique. Chaque chiffre ouvre **exactement** ce qu'il annonce, ce qui a
  demandé un filtre d'appoint sur la liste des fiches.
- **Tests** sur `parse_camt053()`, `resumer_texte_postfinance()`,
  `marchand_carte()`, `contrepartie_ligne()` et le filtre de géocodage —
  aucun n'était couvert, ce qui explique qu'un changement de version de schéma
  soit passé inaperçu.

### Modifié
- **« Salaires à verser » plafonné à huit lignes.** La carte affichait toutes
  les fiches impayées et s'étirait sans limite, déséquilibrant les colonnes du
  tableau de bord. Les plus anciennes restent en tête et le total porte toujours
  sur l'ensemble, ce que le libellé précise quand la carte est tronquée.
- **Carte Suisa** : le nombre porte la gravité — ambre pour ce qui attend, rouge
  pour ce qui manque, neutre à zéro.
- **Carte « Factures émises »** : « Total » remplace « Total émis ».
- **Tableau de détail des factures PDF** : filet d'un point sous l'en-tête, d'un
  demi-point entre les lignes. Le filet du total est redessiné par-dessus son
  fond gris, qui en recouvrait la moitié basse et le faisait paraître deux fois
  plus fin que les autres.

## [2.4.2] — 2026-08-29

### Ajouté
- **Carte « Suivi du booking » au tableau de bord.** Pour une étiquette donnée,
  une barre proportionnelle montre où en est le démarchage : contactées il y a
  moins d'un mois (vert clair), moins d'un an (vert), moins de trois ans
  (ambre), plus de trois ans ou jamais (gris). Chaque segment — et chaque ligne
  de la légende — ouvre la liste correspondante sur ?p=structures.

  Les bandes reprennent **exactement** les tranches du filtre « Contacté », pour
  que le compte annoncé et la liste ouverte disent la même chose : vérifié sur
  les 44 segments que produisent toutes les étiquettes de la base, sans écart.
  L'étiquette suivie est mémorisée **par compte** : chacun retrouve la sienne.
- **Table `utilisateur_preferences`** (migration 74) : les choix d'affichage
  propres à un compte, qui survivent à la déconnexion — contrairement aux
  filtres de liste, qui vivent en session, et aux `parametres`, globaux à
  l'association. Helpers `preference()` / `preference_definir()`.

### Modifié
- **L'axe analytique d'une ligne de facture se modifie même sur une facture
  émise.** Il ne figure pas sur le document envoyé au débiteur : c'est une
  donnée de comptabilité interne, qu'on affine souvent une fois le rattachement
  au projet tranché. Les montants, eux, restent figés dès l'émission. La colonne
  « Axe » s'affiche désormais dès qu'un axe existe et qu'on peut en poser un —
  auparavant elle n'apparaissait qu'une fois l'axe déjà choisi, ce qui rendait
  la première affectation impossible depuis cette page.

## [2.4.1] — 2026-08-29

### Modifié
- **Facture : lier un événement se fait depuis un champ de recherche**, offert
  d'emblée quand rien n'est lié — il n'y a rien à « modifier », seulement
  quelque chose à lier, et le crayon coûtait un clic pour rien. Un événement
  déjà lié garde son nom cliquable, et le crayon rouvre le même champ,
  pré-rempli, dont la ligne « — aucun — » délie. Le bouton d'enregistrement
  devient l'icône « lien » des liaisons de structures, à droite du champ.
- **Formulaire de facture : la structure se cherche** au lieu de se dérouler.
  Le menu portait près de 3000 entrées ; « + Nouvelle structure » reste la
  première ligne de la liste.
- **Une structure créée depuis une facture peut recevoir sa catégorie**, dans
  le même arbre que la fiche structure. Elle naissait sans, donc absente des
  filtres et des listes qui s'y appuient.
- **Tableau des lignes du PDF** : marges internes plus généreuses, filets
  horizontaux seulement — ni au-dessus de l'en-tête ni sous le total — aucune
  bordure verticale, et un trait de 1 pt.
- **Fenêtre « Contacter » sur téléphone** : « Annuler » et « Enregistrer le
  brouillon » se réduisent à leur icône, pour que les trois commandes tiennent
  sur une ligne sans reléguer « Envoyer ».

### Corrigé
- **Un tableau placé dans une carte débordait de son cadre** de 14 px de chaque
  côté (?p=facture, employés d'un événement, résultat d'import d'événements) :
  la marge négative qui fait courir les grandes listes jusqu'aux bords de la
  page s'appliquait aussi à eux.
- **Un carré gris précédait l'en-tête « Statut » de ?p=evenements_liste** :
  l'icône de statut de ?p=structures s'y invitait faute de masque à appliquer
  dans un en-tête. Elle est désormais réservée aux lignes qui portent un statut.
- **Le bouton « Contacter » n'avait plus d'espace entre son icône et son texte
  sur téléphone** : les boutons d'en-tête y sont réduits à leur icône, avec un
  écart nul — celui-ci garde son libellé, donc son écart.

## [2.4.0] — 2026-08-28

### Ajouté
- **Bouton « Contacter » sur une fiche structure** (?p=structure) : écrire à un
  contact précis sans passer par une campagne. Choix de l'expéditeur et du
  destinataire (les contacts « booking » d'abord), fiche du destinataire sous le
  sélecteur, chargement d'un modèle de message dont les variables sont résolues à
  l'écran — et **suivent le destinataire** si on en change, sauf si le texte a
  été retouché à la main. Brouillon enregistrable (un par structure), et à
  l'envoi : copie cachée à l'expéditeur, entrée d'historique de type
  « mailing » — donc mise à jour de la date de dernier contact.

  Le bouton apparaît **désactivé, avec la raison en infobulle**, si la structure
  est « ne pas contacter »/inactive ou si plus aucun contact n'est joignable. La
  définition de « joignable » est celle du mailing (contact actif, non
  désinscrit, adresse hors liste d'exclusion) : une seule fonction sert à la
  fois au bouton, au sélecteur de destinataire et au refus côté serveur.
- **Boîtes d'expédition multiples pour le booking** (table
  `mailing_expediteurs`) : un expéditeur n'est plus une adresse mais une
  **boîte**, avec son propre serveur SMTP — « diffusion@ » et « production@ »
  peuvent vivre chez deux hébergeurs différents. Chaque champ SMTP laissé vide
  retombe sur le profil hérité puis sur le serveur général. Un modèle propose
  une boîte par défaut, une campagne fixe la sienne, et la file d'attente la
  transporte : une campagne partie sous une adresse finit sous la même, même si
  les réglages changent pendant qu'elle se vide.
- **Sous-module « Envois groupés »** (dépend de Booking) : les campagnes de
  mailing s'activent séparément du CRM. Le booking seul garde ses structures,
  ses modèles de message et sa liste d'exclusion — dont se sert le message
  individuel. Les modules dépendants (celui-ci, et Comptabilité analytique)
  s'affichent **décalés sous leur parent** dans Paramètres → Modules.
- **Paramètres → E-mails scindé en deux écrans** : « Envois généraux » (fiches
  de salaire et factures — les deux seuls envois qui empruntent ces réglages) et
  « Envois pour le booking » (boîtes d'expédition, débit d'envoi). Rien n'y est
  partagé, ni les adresses, ni le serveur, ni le rythme.

### Modifié
- **Formulaire de contact d'une structure, repris entièrement.** L'ajout et la
  modification partagent un seul balisage
  (`views/_structure_contact_form.php`) : ils avaient divergé, et la carte
  n'avait pas la classe `.form` — sans laquelle aucun `<label>` n'hérite du
  style de champ du site. Quatre rangées, « Administration » devient
  « Facturation », plus de mode « édition » global (chaque ligne porte son
  crayon, révélé au survol), annuler/enregistrer en tête du cadre et supprimer
  en pied.
- **Modèles de message (?p=mailing_modeles)** : lecture par défaut, cadre
  d'édition au crayon, titre renommable — ce que la route ne permettait pas, le
  nom servant de clé (`INSERT OR REPLACE`) : renommer créait un second modèle.
  Elle écrit désormais par identifiant.
- **Comptes de structures cliquables** dans Paramètres → Catégories, Étiquettes
  et Pays & régions, sous la même forme partout, et l'onglet Booking gagne un
  raccourci « Catégories » vers ces trois référentiels.
- **Écran Paramètres → Modules** : le badge « nécessite Comptabilité » et son
  infobulle étaient écrits en dur ; ils nomment maintenant le module réellement
  manquant, ce que l'arrivée d'un second module dépendant rendait nécessaire.

### Corrigé
- **`?p=structure` levait une erreur JavaScript à chaque affichage** : le script
  du titre appelait encore `lassoInitFlagToggle()`, supprimée avec l'étoile.
- **Un contact désinscrit restait joignable** depuis le bouton « Contacter » :
  se désinscrire pose `desinscrit`, sans ligne d'exclusion — ne regarder que la
  liste d'exclusion laissait écrire à quelqu'un qui venait de demander le
  contraire.
- **« Adresse de réponse » ne servait à rien** : le champ existait, s'annonçait
  comme un reply-to à l'écran, et n'était posé nulle part. Les fiches de salaire
  et les factures le portent maintenant en « Répondre à : », l'expéditeur
  servant de repli.
- **L'identifiant SMTP était validé comme une adresse e-mail** : les hébergeurs
  qui authentifient sur un login (`u123456`) rendaient la configuration
  impossible.
- **Un POST sans section écrasait le débit d'envoi** du mailing par ses valeurs
  par défaut, sur le nouvel écran booking.
- Les liens « N structures » des paramètres ouvraient la liste sur le dernier
  filtre utilisé (suite de 2.3.12, étendu aux étiquettes et aux pays/régions).

### Nettoyé
- **Règle « qui peut être contacté » unifiée** : elle existait en trois
  exemplaires sous deux formes contraires (liste blanche en SQL, deux listes
  noires en PHP), qui ne s'accordaient que parce qu'il y a quatre statuts.
- **Bascule lecture/édition factorisée** (`lassoInitBlocEdition()`) : quatre
  écrans la réécrivaient à l'identique en JavaScript en ligne. Tous gagnent au
  passage la restauration des valeurs à l'annulation, que deux seulement
  faisaient.
- **Sept fonctions mortes supprimées**, une boucle de 31 requêtes ramenée à deux
  agrégats (Paramètres → Pays), et `views/structure_form.php` allégé de 280
  lignes (carte Contacts et fenêtre « Contacter » extraites en partiels).

### Migrations
- **71** : table `mailing_expediteurs`, et l'expéditeur devient une référence
  (`expediteur_id`) sur les modèles, les campagnes et la file d'attente. Reprend
  le profil SMTP booking existant comme première boîte.
- **72** : `structure_message_brouillons` — un brouillon par structure.
- **73** : le sous-module « Envois groupés » reprend l'activation et les droits
  du booking, faute de quoi la mise à jour aurait éteint le mailing et retiré
  l'accès à tous les comptes.

## [2.3.13] — 2026-08-28

### Ajouté
- **Les comptes « N structures » des paramètres mènent tous à la liste
  correspondante.** Ils étaient cliquables sur Catégories seulement ; ils le
  sont maintenant sur Étiquettes, et la page Pays & régions, qui n'en affichait
  aucun, en a un par pays et par région. Les trois écrans partagent la même
  forme (celle des étiquettes, la plus ancienne) et le même lien, produit par
  `lien_structures_filtre()` — donc les mêmes garanties qu'en 2.3.12 : tous les
  autres filtres remis à zéro, statut compris. Vérifié sur les 105 liens que
  produisent aujourd'hui étiquettes, pays, régions et catégories, session
  volontairement salie avant chacun : aucun écart entre le compte annoncé et le
  nombre de lignes obtenues.
- **Filtre « région » sur ?p=structures**, porté par l'URL seule. Sans lui, le
  compte d'une région (2823 structures sur 2949 en portent une) n'aurait mené
  nulle part : la liste n'a pas de colonne `grande_region`. Comme
  `non_localises`, il n'a pas d'entonnoir, n'est jamais mémorisé en session, et
  un bandeau signale qu'il est actif avec de quoi le quitter. Les liens qui le
  posent y joignent toujours le pays — deux pays peuvent avoir une région
  homonyme.
- **Onglet « Catégories » dans le module Booking**, vers les trois référentiels
  Pays / Catégories / Étiquettes. Arrivé par lui (`?depuis=booking`), ces pages
  sont coiffées du bandeau Booking et non de celui des paramètres, et leurs
  sous-onglets emportent la provenance : on ne retombe plus dans Paramètres en
  passant de l'un à l'autre. Sans provenance explicite — lien direct, favori,
  navigation depuis Paramètres — rien ne change, `nav_groupe_actif()` ne
  rattachant ces trois routes à un module que si le lien le dit.

### Modifié
- **Formulaire de contact de ?p=structure, repris entièrement.** L'ajout et la
  modification avaient divergé (ordre des champs différent, « Rôle » contre
  « Autre rôle », des `.grid2` imbriqués dans une `.grid3` qui écrasaient
  Prénom/Nom sur un tiers de largeur) : ils partagent désormais un seul
  balisage, `views/_structure_contact_form.php`. Surtout, la carte n'avait pas
  la classe `.form` — sans elle aucun `<label>` n'hérite du style de champ du
  site, d'où des libellés collés à leur champ et des rangées empilées sans
  respiration. Quatre rangées maintenant : Prénom/Nom, Rôle, E-mail/Téléphone,
  puis formulaire de contact (toute la largeur) et langue (la sienne).
- **« Administration » devient « Facturation »** sur la case comme sur la
  pastille de la ligne. Le mot change à l'écran, pas la donnée
  (`est_administration`) ni le comportement.
- **Rôle en une ligne** : les deux rôles fonctionnels et le rôle en clair
  répondent à la même question, ils tiennent sous un libellé unique, avec une
  seule infobulle pour les deux cases au lieu d'une chacune.
- **Plus de mode « édition » global sur la carte Contacts** : la commande
  d'ajout est toujours là (icône seule, à droite), et chaque ligne porte son
  crayon, révélé au survol de sa ligne et permanent au tactile. Il fallait deux
  clics avant la moindre correction.
- **Cadre d'édition compacté** : champs à 6px de marge interne au lieu de 10
  (43px → 35px de haut), rangées resserrées, filet interne supprimé — le cadre
  s'ouvre au milieu d'une liste, il ne doit pas repousser le reste hors de
  l'écran. Une seule respiration verticale, 10px : `.fieldset-groupe .grid2`
  ajoutait 14px sous chaque paire de champs, qui s'empilaient sur les 10px des
  libellés et donnaient deux écarts à 24px pour trois à 10px.
- **Annuler et enregistrer en haut à droite du cadre**, en icônes ;
  **supprimer en bas**, au style `danger` de tous les boutons de suppression du
  site. Deux `<form>` ne pouvant pas s'imbriquer, la suppression est posée à
  côté du formulaire d'édition et son bouton la vise par `form="contact-del-N"`.
- **Les contacts venus des structures liées ont enfin une commande** : une
  ligne sur deux sans bouton laissait croire à un bug d'affichage. Ils
  appartiennent à une autre fiche et ne se modifient pas d'ici — le bouton
  (icône « bâtiment », pas un crayon) mène à leur structure d'origine.
- **Sous-catégories des filtres de colonne, suite de 2.3.12** : l'onglet
  « Structures » des paramètres s'appelle maintenant « Catégories », et la page
  perd son paragraphe d'introduction.

### Déplacé
- **« Synchroniser depuis les structures » quitte Paramètres → Catégories pour
  ?p=dev**, où il devient une section « Sous-catégories non déclarées » : au
  lieu d'un bouton qui agissait à l'aveugle, la liste de ce qui manque
  (catégorie, sous-catégorie, nombre de structures concernées), des cases à
  cocher et une application à la seule sélection — mêmes conventions que les
  autres outils de la page, résumé en tête compris. Les clés cochées sont
  reconfrontées à la détection avant écriture. Aucune sauvegarde préalable :
  l'action n'écrit que dans la taxonomie, jamais sur une fiche.

## [2.3.12] — 2026-08-27

### Modifié
- **Filtre « Catégorie » de ?p=structures : l'escalier des sous-catégories
  emmène sa case à cocher.** Les libellés arborescents arrivaient préfixés
  d'espaces insécables, posées *après* la case — la colonne de cases restait
  donc parfaitement droite sous une liste visiblement décalée. Le préfixe est
  maintenant traduit en marge interne sur le `<label>`, et doublé au passage
  (14px par niveau contre ~7 auparavant) : la hiérarchie se lit d'un coup d'œil
  au lieu de se deviner. Vaut pour tout filtre à libellés indentés, la
  conversion étant faite dans `filtre_colonne_html()`.

### Corrigé
- **Les compteurs « N structures » de Paramètres → Catégories menaient à la
  mauvaise liste.** Le lien passait `categorie_id=27`, mais `filtre_coche()`
  n'accepte une valeur de l'URL que si le marqueur `_set` l'accompagne — sans
  lui, elle relit la SESSION. Le paramètre était donc purement ignoré et la
  liste s'ouvrait sur le dernier filtre utilisé : après un filtrage sur
  « Festival », cliquer « 75 structures » depuis « Radio » en affichait 383.
  `statut=tous` ne faisait rien non plus, cette valeur n'existant pas.

  Second piège, moins visible : les filtres sont mémorisés en session. Ne poser
  que la catégorie aurait laissé un pays ou une étiquette actifs, et le compte
  annoncé n'aurait pas été celui obtenu. Le lien remet donc **tous** les filtres
  à zéro, recherche texte et champs jauge/mois compris, et vide le statut — la
  page Paramètres compte toutes les structures, inactives incluses.

  Le lien est désormais produit par `lien_structures_categorie()`
  (lib/booking.php) plutôt qu'écrit à la main dans la vue. Vérifié sur les 51
  catégories qui portent au moins une structure, session volontairement salie
  avant chacune : aucun écart entre le nombre annoncé et le nombre obtenu.

## [2.3.11] — 2026-08-27

### Modifié
- **« Contacté » et « Modifié » affichent une durée, plus une date.** La question
  qu'on se pose devant ces colonnes n'est pas *quand* mais *depuis combien de
  temps* — « 21.11.2022 » demandait un calcul mental à chaque ligne. On lit
  désormais « 4 ans », « 3 mois », « ce mois-ci ». Sans « il y a » devant :
  l'en-tête dit déjà de quoi il s'agit. La date exacte reste au survol, seule et
  sans phrase autour.

  **Une icône dit de quel événement la durée parle** : enveloppe pour un
  contact, crayon pour une vraie modification, cercle-plus pour une fiche créée
  à l'import et jamais retouchée. Ce dernier cas concerne 2160 fiches sur 2952 :
  la colonne y affichait une date de *création* que seul l'italique distinguait,
  sans légende depuis que l'infobulle avait été retirée en 2.3.8.

  Jamais contactée — 2307 fiches sur 2952 — se lit à un simple trait, sans
  enveloppe : l'icône annoncerait un échange qui n'a pas eu lieu.

  Les trois icônes existaient déjà pour les mini-cartes ; elles sont désormais
  déclarées une seule fois pour toutes les largeurs. Posées en masque CSS et non
  en `<svg>` dans le balisage, elles ne coûtent rien : la page compressée passe
  de 196 317 à 196 398 octets, soit 81 octets pour l'ensemble.

- **L'échelle typographique du tableau passe de cinq corps à quatre.** Le nom de
  ville monte à 13 px, la catégorie-feuille, les étiquettes et les deux colonnes
  de suivi à 11 px. Ne restent à 9 px que le drapeau, le département et la
  catégorie parente — ce qui lève une ambiguïté, pas ce qu'on lit. Les
  mini-cartes gardent leur propre échelle, pour que le nom de la structure
  continue d'y dominer.

- **En mini-carte, « Contacté » passe au-dessus de « Modifié »** : c'est la date
  de contact qui décide d'une relance, celle de modification n'est qu'un repère
  de fraîcheur de la fiche.

- **Les étiquettes s'affichent par ordre alphabétique.** Trois requêtes les
  produisent — la liste, la cellule re-rendue après un ajout, les mini-fiches
  d'un événement — et elles trient désormais à l'identique : sans cela l'ordre
  changeait sous les yeux au premier ajout. Le tri replie les accents
  (`SANS_ACCENTS()`), sans quoi « À contacter… » se retrouvait après « Ne pas
  contacter » ; `COLLATE NOCASE` ne replie que l'ASCII.

## [2.3.10] — 2026-08-23

### Ajouté
- **Les étiquettes se gèrent depuis la liste des structures.** Une croix sur
  chaque étiquette la détache de sa structure ; le « + » ouvre la liste
  complète, et **un clic sur un nom l'attache aussitôt** — deux clics en tout.
  Le « + » du formulaire ne sert plus qu'à créer une étiquette inexistante dont
  on vient de taper le nom.

  **Plus aucun rechargement de page** : ajout et retrait passent par une requête
  de fond et ne remplacent que la cellule concernée. La page pèse 3,9 Mo et
  75 000 balises, la réponse en fait 356 octets — et on ne perd plus ni la
  position de défilement, ni la page de pagination, ni la recherche en cours.
  L'étiquette choisie prend sa place en sourdine le temps de l'aller-retour.
  La cellule est rendue par une seule fonction, appelée par la vue pour les 2959
  lignes comme par les routes pour leur réponse : le balisage ne peut pas
  diverger entre le premier rendu et sa mise à jour.

- **Renommer ou supprimer une étiquette depuis son filtre** (`?p=structures`) :
  un crayon au survol change le libellé en champ de saisie et se mue en
  enregistrer / supprimer / annuler. La suppression annonce sa portée exacte —
  « 129 structures la portent et la perdront ; aucune fiche n'est supprimée » —
  et le compte vient de la requête qui construit déjà la liste. Le renommage
  partage sa règle d'unicité avec Paramètres → Étiquettes plutôt que de la
  redire.

- **La ligne d'en-têtes reste sous les onglets au défilement** (dès 1280 px de
  large). En dessous, le défilement horizontal des tableaux larges reste
  indispensable et l'en-tête redevient ordinaire : les deux s'excluent, un
  conteneur qui défile devenant le point d'ancrage des éléments collants.

- **« Contacté » de moins d'un an ressort en vert, en gras, avec une enveloppe.**
  C'est la seule colonne où l'ancienneté se juge d'un coup d'œil.

### Modifié
- **La colonne « Statut » prend une icône pour en-tête** (cercle pointé) : elle
  ne contient que des icônes, et le mot y occupait deux fois la largeur de son
  contenu. Le nom reste au survol et pour les lecteurs d'écran.
- **Un filtre actif se voit sur son entonnoir** — coloré et plus épais. Les
  pastilles de valeurs actives disparaissent donc des en-têtes de colonne (24
  en tout, sur cinq écrans) : elles répétaient la barre d'outils et faisaient
  passer la ligne d'en-tête de **42 à 92 px**.
- **Les structures liées passent sous le nom**, en ligne secondaire, au lieu
  d'une colonne à elles. Elles qualifient la structure et se lisent avec elle.
- **« Dernier contact » devient « Contacté », « Dernière modification » devient
  « Modifié »**, cette dernière reléguée en fin de ligne : c'est une date de
  service, qu'on consulte rarement et jamais en premier.
- **La colonne « Contact » n'est plus affichée**, mais reste **cherchable** : la
  recherche de cette liste filtre en JavaScript sur le texte des lignes, les
  noms de contacts y demeurent donc trouvables sans occuper de colonne.
- **Deux colonnes s'effacent selon la provenance** : arrivé du booking, on ne
  vient pas compter des factures ; arrivé de la facturation, la date de dernier
  contact n'est pas le sujet. Sans provenance explicite, la liste montre tout.
- **Le rail de navigation dit d'où l'on vient** (`&depuis=`), comme les onglets
  de module le faisaient déjà. `?p=structures` appartient à trois groupes ; sans
  ce marqueur, le rail y arrivait sans le préciser.
- **Le « + » d'ajout d'étiquette** n'a plus de fond : un contour pointillé et un
  chiffre gras. Il cesse de se lire comme une étiquette de plus au bout de la
  série et dit ce qu'il est — une place vide.
- **Les étiquettes du tableau passent au plus petit corps**, celui des
  mini-cartes, et une cellule sans étiquette ne montre plus de tiret.

### Supprimé
- **Le marquage rapide par étoile**, jugé source de confusion — sur les deux
  écrans, plus son filtre « Marquage » et son action groupée. Aucune des 2962
  structures n'était marquée : la fonctionnalité n'avait jamais servi, la
  retirer ne cache donc rien. Le code devenu mort est supprimé avec elle
  (fonction de rendu, route, JavaScript, CSS et jetons d'icônes) ; seule la
  colonne `flag` reste en base, vide.

### Corrigé
- **La case à cocher et l'icône de statut n'étaient pas alignées** — 2,13 px
  d'écart mesurés, dus à deux règles d'alignement différentes dans deux cellules
  voisines. L'écart est désormais nul.

## [2.3.9] — 2026-08-22

### Ajouté
- **La date d'une entrée d'historique se choisit et se corrige.** Le formulaire
  d'ajout d'une note porte un champ date, pré-rempli à aujourd'hui : une note
  se rédige souvent après coup (« appelés lundi ») et se datait jusqu'ici du
  jour de la saisie. Et chaque entrée saisie à la main s'ouvre en édition sur
  place — contenu, date, bascule note ↔ prise de contact — d'un crayon qui
  apparaît au survol de la ligne.

  Seules les entrées « Note » et « Contact / mailing » sont modifiables. Les
  entrées « Modification » sont produites automatiquement par l'application et
  valent journal d'audit ; les rendre réinscriptibles leur ôterait leur raison
  d'être. « Dernier concert » se corrige depuis le champ de la fiche dont elle
  découle.

  L'heure n'est jamais demandée — l'écran ne parle que de date — mais elle est
  **préservée** : redater une entrée garde son heure d'origine, au lieu d'écrire
  un « 00:00 » que l'affichage montrerait comme un fait. À l'ajout, l'heure est
  celle du moment, ce qui garde l'ordre à l'intérieur d'une journée. Les entrées
  importées, stockées en date seule, le restent.

  `dernier_contact_le` est recalculé après chaque modification : il est
  dénormalisé depuis le maximum des entrées « mailing », donc changer la date
  **ou** le type d'une entrée le périme. Le recalcul porte sur la structure qui
  PORTE l'entrée, pas forcément celle qu'on regarde — l'historique affiché
  fusionne celui des lieux organisés.

  **L'acte de création ouvre désormais le flux** : la fiche a une date de
  création (ou d'import) que seule la table `structures` portait, et sans elle
  l'historique commençait au milieu de nulle part. Elle est synthétisée à
  l'affichage, se range à sa date, et n'est pas modifiable.

  **Chaque entrée porte une icône choisie sur ce qu'elle raconte**, non sur son
  seul type : un changement de statut prend l'icône ET la couleur du statut
  atteint, une liaison de lieu un maillon, une étiquette son étiquette. Sans
  cela, les 90 entrées « Modification » d'une fiche portaient toutes le même
  crayon gris et ne se distinguaient qu'à la lecture. Les entrées d'avant la
  migration 63 (« Statut : active/inactive », vocabulaire d'alors) sont
  traduites à la lecture — 34 sur 34 reconnues au lieu de 3.

### Modifié
- **La fiche structure sépare « Historique » et « Historique détaillé ».** La
  première garde les dates de synthèse (connu via, dernier contact, dernière
  modification, création) dans sa colonne ; la seconde, **pleine largeur sous
  la grille**, accueille l'ajout de note et le flux. Le flux était à l'étroit
  dans une colonne de 400 px : les libellés se cassaient en quatre lignes et
  l'ajout de la date a rendu la chose intenable.

  La barre d'ajout est une bande à fond distinct, alignée sur les bords de la
  carte, où date, note, « prise de contact » et le bouton tiennent sur une
  seule ligne et à la même hauteur. Les entrées se lisent une par ligne — date,
  contenu, type et auteur à droite — cinq d'emblée au lieu de deux, le reste
  derrière « Voir les N précédentes », centré.

  L'édition d'une entrée réutilise telle quelle la bascule des cartes de la
  fiche (crayon → enregistrer / annuler, mêmes boutons, même animation) : rien
  de spécifique à l'historique, ni en CSS ni en JavaScript.

### Corrigé
- **Le logo de la page de connexion restait celui du thème clair en mode
  sombre**, donc une encre foncée sur un fond foncé — quasi invisible. La page
  ne rendait qu'une variante, alors que le rail rend les deux depuis toujours
  et laisse le CSS trancher. Même mécanique désormais, avec le même repli quand
  une seule variante est configurée. Vérifié dans les quatre états du thème
  (système clair ou sombre, croisés avec un choix explicite ou aucun).

## [2.3.8] — 2026-08-21

### Modifié
- **?p=structures se charge plus vite** : la page passe de 6,99 Mo à 4,12 Mo
  (−41 %), de 254 Ko à 196 Ko une fois compressée (−23 %), et de 93 593 à
  79 599 balises dans le tableau (−15 %). Mesuré au navigateur, le temps
  d'analyse et de construction du DOM tombe de ~157 ms à ~120 ms ; le serveur,
  lui, répond en autant de temps qu'avant.

  Le corps du tableau fait 98 % de cette page, et une ligne y pesait 2288
  octets pour 157 octets de texte utile. Cinq sources de répétition ont été
  retirées, sans qu'aucune fonction disparaisse :

  - **Les icônes de statut et de marquage ne sont plus dans le balisage.**
    Rendues 5928 fois (deux par ligne), elles coûtaient 439 Ko et 11 856 nœuds
    pour deux dessins qui ne varient jamais. Elles viennent désormais d'un
    masque CSS choisi d'après ce que le balisage déclarait déjà — `data-statut`
    sur la ligne, `.flag-*` sur le bouton. La couleur suit toujours le texte,
    donc le thème sombre aussi. Le JS n'a plus d'icône à réinjecter au clic :
    il change la classe, le CSS fait le reste (1,6 Ko de moins dans `app.js`).
  - **`data-href` sur chaque ligne** recopiait à l'octet près le lien du nom
    déjà présent dans la ligne : 56 octets par ligne, 15,9 Ko compressés.
    `go()` retombe sur ce lien quand l'attribut manque ; les autres listes, qui
    le posent toujours, ne changent pas.
  - **`data-flag-table` et `data-flag-valeur`** : le premier valait toujours
    « structure », valeur sur laquelle le JS retombe déjà en son absence ; le
    second n'était jamais lu.
  - **L'infobulle « Créée ou importée le… »** de la colonne « Dernière
    modification », répétée sur 2159 lignes : 203 Ko et autant de `<span>`.
    L'italique de la colonne dit déjà qu'il s'agit d'un repli.
  - **L'indentation du gabarit entre les cellules** — 751 Ko d'espaces que le
    navigateur ne rend pas. Le gabarit reste lisible : c'est sa sortie qui est
    compactée (`compacter_cellules()`, lib/helpers.php), et seulement aux
    endroits où le HTML ne rend rien. À l'intérieur d'une cellule, les espaces
    sont réduites à une seule et non supprimées : elles y séparent deux
    étiquettes ou une icône et un nom.

## [2.3.7] — 2026-08-21

### Ajouté
- **Doublons potentiels dans « Paramètres → Incohérences »**, à côté des
  doublons exacts. Rapproche les structures dont le nom se ressemble à au moins
  le seuil choisi (80, 85, 90 ou 95 %) et dont le département / canton est
  identique — les saisies en double sous une variante, qu'un `GROUP BY` ne peut
  pas voir : « Festival Ça Va Bien S'Passer » et « Festival « Ca va bien
  s'passer » », « Go out » et « Go Out ». La comparaison ignore la casse, les
  accents et la ponctuation. Sur la base actuelle : 119 rapprochements à 85 %,
  34 à 90 %.

  Le canton n'est pas qu'un critère de pertinence, c'est ce qui rend le
  balayage réaliste : sans lui, 2965 structures font 4,4 millions de paires.
  Les fiches sans canton renseigné ne sont donc pas comparées, et l'écran le
  dit. Les doublons déjà exacts ne sont pas répétés.

  Le résultat est une liste de **paires**, jamais des groupes transitifs : si A
  ressemble à B et B à C, A et C peuvent n'avoir rien à voir, et les fondre
  proposerait une fusion que personne n'a jugée.

  Chaque paire se **fusionne** (la fiche la plus ancienne est conservée, comme
  pour les doublons exacts, avec sauvegarde automatique de la base) ou se met
  **de côté** : un rapprochement légitime — une antenne et sa maison mère, deux
  salles d'un même lieu — ne sera plus reproposé. Les paires écartées se
  relisent en bas de la carte et se remettent en jeu d'un clic. « Ignorer » ne
  touche à aucune fiche.

## [2.3.6] — 2026-08-21

### Corrigé
- **Le filtre « Dernière modification » de `?p=structures` ignorait les dates de
  création**, alors que la colonne, elle, s'y replie depuis la 2.3.3 quand rien
  n'a été modifié. Une structure importée la veille s'affichait donc à sa date
  mais ne sortait sous aucune tranche récente — elle n'était trouvable que sous
  « Jamais », avec 2160 autres. Le filtre porte désormais sur la date affichée,
  repli compris : les 2965 structures se répartissent dans les tranches (2158
  sous « Ce mois »), et « Jamais » ne garde que les lignes sans aucune date.
  Les dates sont au passage ramenées au jour avant comparaison, sans quoi une
  création de la veille tombait dans « Moins de 24 h ».
- **La carte des structures perdait le filtre par étiquette** : la vue ne
  chargeait pas la liste des étiquettes, si bien que le filtre n'avait pas de
  bouton dans son panneau — et qu'une étiquette déjà active s'y affichait sous
  son numéro brut (« 2 ») au lieu de son nom.

### Ajouté
- **Bouton « Filtres » sur `?p=fiches` et `?p=facturation_liste`** en mode
  téléphone. La mise en cartes masque le `<thead>`, et avec lui les entonnoirs
  accrochés aux en-têtes : ces deux listes étaient devenues infiltrables sur
  téléphone. Même panneau que les structures et les événements — les filtres y
  portent leur libellé, faute d'en-tête pour les nommer, et la bande des filtres
  actifs les résume dessous.

### Modifié
- **Le bouton « Filtres » indique combien de filtres sont actifs**, d'une
  pastille chiffrée et d'un fond teinté, comme un filtre nommé. Panneau fermé,
  rien ne le disait : la bande des filtres actifs vit *dans* le panneau, donc
  une liste filtrée se lisait comme une liste complète.

## [2.3.5] — 2026-08-21

### Corrigé
- **Ajouter une étiquette depuis la fiche d'une structure échouait** sur une
  erreur fatale (violation de clé étrangère) : le formulaire d'étiquette de la
  fiche et celui, mutualisé, de la liste des structures portaient le même
  identifiant HTML. Le script qui pilote celui de la liste attrapait donc celui
  de la fiche et y remettait l'identifiant de structure à vide, l'ajout partant
  alors avec un id 0. Chacun a maintenant son identifiant, et le script ne
  répond qu'aux boutons « + » qui portent un identifiant de structure.
  Régression présente depuis la 2.3.0.
- **Le défilement horizontal des tableaux restés des tableaux sur téléphone
  était supprimé** — la comptabilité en particulier, dont les colonnes ne
  tiennent pas dans un écran. La règle qui le désactive n'a de sens que pour les
  listes en cartes, mais elle n'avait jamais été cloisonnée derrière
  `.liste-cartes` : elle visait `.table-scroll`, le conteneur commun à tous les
  tableaux. Elle est simplement retirée — les listes en cartes tiennent dans la
  largeur d'elles-mêmes et ne défilent donc pas.

### Ajouté
- **?p=evenement : les structures liées s'affichent en mini-fiches** dans la
  carte « Organisation », au lieu d'une simple pastille « Nom — Ville ». Même
  vocabulaire que les fiches de `?p=structures` : nom, ville avec drapeau et
  canton, catégorie et les deux dates. Le statut y est porté par son **icône**
  — cœur, coche, croix, cercle pointillé — et non par la bordure d'une case à
  cocher comme dans la liste : il n'y a rien à cocher ici, et un carré bordé y
  aurait faussement l'air d'une case. Les étiquettes de chaque structure y
  figurent aussi, sur leur propre ligne — sans le bouton « + » de la liste : on
  étiquette une structure depuis sa fiche, pas depuis l'organisation d'un
  événement.

### Modifié
- **Le menu burger passe à gauche sur téléphone**, avec le tiroir qui s'ouvre du
  même côté et son bouton de fermeture au même endroit — la navigation est à
  gauche sur bureau, elle l'est désormais partout.

## [2.3.4] — 2026-08-20

### Corrigé
- **Les listes salaires, employés, événements et factures étaient illisibles sur
  téléphone** depuis la 2.3.2. La mise en mini-cartes de `?p=structures` ciblait
  `.list-wide`, une classe que ces quatre listes partagent : leurs lignes
  passaient en grille sans avoir la moindre classe `col-*`, en-têtes masqués et
  cellules superposées. Toute la mise en cartes est désormais cloisonnée
  derrière `.liste-cartes`, une classe que la vue pose explicitement.

### Ajouté
- **Les quatre autres listes passent aussi en mini-cartes sur téléphone**, avec
  les champs retenus pour chacune : salaires (employé, mois, brut, net,
  paiement, accusé d'envoi), employés (nom, dernière fiche), événements (date,
  spectacle, ville et salle, statut), factures (structure, numéro, échéance,
  montant, paiement). Même mécanique que les structures — les mêmes `<td>`
  replacés en grille, aucun gabarit supplémentaire — chaque liste ayant son
  propre agencement. Les colonnes masquées le sont **par exclusion** : une
  colonne ajoutée un jour au tableau sera écartée d'office de la carte, plutôt
  que d'y apparaître sans qu'on l'ait voulu. Chaque liste met en avant ce par
  quoi on la parcourt : l'employé et le mois au même corps pour les salaires,
  la date pour l'agenda des événements, le montant pour les factures.

### Modifié
- **?p=structures&vue=carte : les filtres passent derrière le bouton
  « Filtres »**, comme en mode mobile, au lieu d'occuper la barre d'outils en
  permanence. La carte n'a aucun en-tête de colonne où poser les entonnoirs, et
  le même panneau sert donc les deux cas ; l'entonnoir « Plus de filtres »
  disparaît, le panneau portant déjà les champs jauge et mois. Le champ de
  recherche retrouve du coup toute la largeur, comme sur les autres pages — il
  n'était rétréci que pour laisser la place aux filtres affichés à plat.
- **?p=evenements_liste : mêmes filtres derrière le même bouton**, en vue carte
  à toute largeur et en vue liste sur téléphone — son `<thead>` y étant masqué
  par la mise en mini-cartes, ses filtres seraient sinon devenus inatteignables.
  Le panneau montre aussi les filtres actifs en pastilles à croix de retrait.
- **Fonds de carte OpenStreetMap en thème sombre.** Les tuiles sont inversées à
  l'affichage plutôt que servies par un second fournisseur : pas d'hôte externe
  supplémentaire, pas de ligne de CSP en plus. Une rotation de teinte rattrape
  l'inversion — sans elle, la végétation vire au rose et l'eau à l'orange. Le
  filtre ne porte que sur le calque des tuiles : marqueurs, tracés et infobulles
  gardent les couleurs de l'application.
- Les **lignes de séparation par mois ou par année** (salaires, factures,
  événements, comptabilité) gardent leur retrait à gauche sur téléphone : leur
  libellé se collait au bord de l'écran. La remise à zéro du retrait de première
  cellule, qui n'a de sens que dans une liste en cartes — c'est la grille de la
  fiche qui l'y pose — est du même coup réservée à celles-ci : appliquée à tous
  les tableaux, elle collait aussi au bord la première colonne de la
  comptabilité.
- **?p=structures sur téléphone : les filets de séparation vont d'un bord à
  l'autre de l'écran**, le tableau reprenant la pleine largeur qu'il a partout
  ailleurs ; le contenu des fiches reste aligné sur le reste de la page.
- **Le nom de structure dispose de 29 px de plus.** La colonne de droite était
  réservée à 136 px quelle que soit la catégorie : « Autres » en occupait 34 et
  le nom se tronquait alors qu'il restait 60 px de libre à côté. Elle se
  dimensionne désormais sur la catégorie, avec un plancher à la largeur d'une
  date — les deux dates étant posées hors flux, elles ne participent pas au
  calcul et déborderaient sur le nom sans ce plancher.

## [2.3.3] — 2026-08-20

### Ajouté
- **?p=structure : date de création / d'import** dans la carte d'historique, à
  côté de « Dernier contact » et « Dernière modification ». `structures.cree_le`
  vaut `datetime('now')` à l'insertion : pour une fiche importée, c'est donc la
  date de l'import et non celle de la création chez la source — d'où le libellé
  « Créée / importée », qui couvre les deux cas.

### Modifié
- **?p=structures sur téléphone : la fiche est réorganisée.** Le nom puis la
  ville à gauche, la catégorie puis les deux dates à droite, les étiquettes sur
  toute la largeur. Chaque information a sa ligne : la ville et la catégorie ne
  se disputent plus la place, et le nom dispose de toute la largeur restante.
  Le canton et la catégorie descendent à 10 px, les étiquettes à 9 px.
- **Le statut passe sur la case à cocher.** L'icône de statut disparaît de la
  fiche ; c'est la **bordure de la case** qui en prend la couleur — rose, vert,
  rouge, gris, les mêmes que la colonne « Statut » du bureau. « Ne pas
  contacter » et « inactif » sont en **pointillés**, de sorte que les deux
  statuts qui disent de laisser la structure tranquille se reconnaissent sans
  lire la couleur. La bordure garde sa teinte même quand la ligne est cochée :
  sélectionner n'efface pas le statut. La cellule de statut reste dans le
  document, hors du champ visuel, pour que son libellé continue d'exister pour
  les lecteurs d'écran.
- **?p=structures sur téléphone : lignes séparées plutôt que cartes
  encadrées.** Chaque fiche n'est plus dans sa boîte ; un filet les sépare.
  L'intérieur ne change pas.
- **Rythme vertical régulier** dans ces lignes : 22 px entre le nom et les
  dates, puis entre les dates et les étiquettes. Les rangées sont désormais de
  hauteur fixe — en « auto », c'était le contenu le plus haut de la rangée, donc
  le bloc de droite, qui décidait où tombaient les dates. Ce bloc (ville,
  drapeau, canton, catégorie) est **sorti du flux** : ce qui est aligné à droite
  ne décale plus ce qui est aligné à gauche. Sa largeur reste réservée dans la
  grille, sans quoi un nom long passerait dessous au lieu de se tronquer.
- **?p=structure sur téléphone : un nom de structure long passe à la ligne** au
  lieu d'être tronqué — la fiche est la page qui doit le donner en entier. Vaut
  aussi pour un nom d'un seul tenant, sans espace.
- **?p=structures : la colonne « Dernière modification » se replie sur la date
  de création** quand aucune modification n'est enregistrée — 2160 structures
  sur 2965 sont dans ce cas et la colonne y restait vide. La date de repli est
  en **italique**, avec son libellé complet au survol, et la mini-carte mobile
  y remplace le crayon par une icône de création : une création n'est pas une
  modification, la colonne ne doit pas laisser croire le contraire. Le filtre
  d'ancienneté de la colonne continue de porter sur la seule date de
  modification, « Jamais » gardant donc son sens de « jamais modifiée ».

## [2.3.2] — 2026-08-20

### Ajouté
- **?p=structures en mini-cartes sur téléphone.** Sous 700 px de large, le
  tableau de douze colonnes se relit en une carte par structure : icône de
  statut et nom à gauche, ville puis drapeau + canton puis catégorie-feuille
  empilés à droite, les deux dates (crayon = dernière modification, enveloppe =
  dernier contact) sous le nom, les étiquettes sur leur propre ligne. Les cases
  à cocher et la barre d'actions groupées restent disponibles. Aucun gabarit
  supplémentaire : ce sont les **mêmes `<td>`** repositionnés en grille CSS —
  à 4000 lignes possibles en mode client, un second balisage aurait pesé plus
  que la page entière. Les colonnes sans place sur un téléphone (structures
  liées, contact, factures, événements) et le marquage rapide restent dans la
  vue bureau, inchangée.
- **?p=structures : bouton « Filtres » sur téléphone.** Le `<thead>` étant
  masqué en mode carte, ses entonnoirs de colonne — statut, catégorie, pays,
  département/canton, étiquettes, marquage, événements, dernier contact,
  dernière modification — se retrouvent derrière un bouton unique (entonnoir,
  sans libellé) à côté de la recherche, avec les champs jauge et mois dans le
  même panneau. Le bouton « Plus de filtres » disparaît alors, pour ne pas
  laisser deux entonnoirs côte à côte. Recherche, bouton de filtres et boutons
  d'action tiennent sur une seule ligne, et le panneau se déploie **par-dessus**
  la liste plutôt que de repousser les boutons d'action à la ligne suivante.
  Le panneau s'ouvre sur la liste des **filtres actifs**, en pastilles à croix
  de retrait — mêmes composants que le ciblage de `?p=mailing_campagne`
  (`.filtres-ciblage-actifs` / `.col-th-actif`), pour que les deux écrans qui
  filtrent des structures se lisent pareil.
- **?p=structures : colonne « Dernière modification »** (petit texte, comme
  « Dernier contact »), avec un filtre d'ancienneté sur chacune des deux
  colonnes : moins de 24 h, cette semaine, ce mois, cette année, 1 à 3 ans,
  plus de 3 ans, jamais. Les tranches sont **disjointes**, de sorte que cocher
  plusieurs cases donne bien leur union — emboîtées, « Cette année » aurait
  absorbé « Ce mois » et les cases n'auraient plus rien voulu dire. La tranche
  « Jamais » n'est pas accessoire : 73 % des dates de modification et 78 % des
  dates de contact sont vides.

### Modifié
- **`?p=mailing_campagne` : le critère « Type de lieu » disparaît**, redondant
  avec « Catégorie » — il filtrait sur `structures.sous_categorie`, exactement la
  colonne que la catégorie interroge déjà pour une sous-catégorie. Retiré du
  formulaire, de la lecture des critères et du SQL de ciblage. Sans effet sur les
  ciblages enregistrés (aucun ne s'en servait) ; la colonne `type_lieu` de
  l'import CSV, qui n'a rien à voir, est inchangée.
- **Zone de filtres unifiée entre `?p=structures` (mobile) et
  `?p=mailing_campagne`.** Là où les filtres ne sont pas accrochés aux colonnes
  d'un tableau, le libellé entre dans le bouton : toute sa surface devient
  cliquable, au lieu d'un entonnoir de 18 px posé à côté d'un texte inerte, et
  l'état actif se lit sans ouvrir le menu — fond teinté plus le nombre de
  valeurs cochées. Même disposition des deux côtés (rangée de boutons qui
  s'enroule, puis la bande des filtres actifs en dessous). Le principe reste le
  menu déroulant à cases à cocher. Les en-têtes de colonne des tableaux
  (`?p=fiches`, `?p=compta_ecritures`, `?p=evenements_liste`,
  `?p=facturation_liste`, `?p=structures` au bureau) gardent l'entonnoir seul :
  le nom de la colonne et les pastilles de valeurs actives y font déjà ce
  travail.
- La pastille de filtre actif « de groupe » (une plage de mois, un encadrement
  de jauge — les critères qui ne sont pas des cases à cocher) devient
  `filtre_pille_groupe_html()` dans `lib/helpers.php`, au lieu d'une fermeture
  locale à `views/mailing_campagne.php`. Les deux écrans la partagent.

- Le bouton « Plus de filtres » prend l'aspect actif des boutons Liste/Carte
  quand le panneau est ouvert : le panneau s'affichant en position fixe, rien
  ne signalait plus, une fois la page défilée, que des filtres supplémentaires
  étaient en jeu.

### Corrigé
- **`?p=mailing_campagne` affichait un commentaire du code en clair** dans la
  page, entre le ciblage et le message. Un commentaire `//` citait une balise
  PHP fermante : `?>` referme le bloc même à l'intérieur d'un commentaire de
  ligne, et les trois lignes suivantes partaient en HTML. Bug présent depuis
  longtemps, donc visible en production.

### Sécurité
- **?p=mailing : le déclenchement manuel de la file d'envoi exige désormais le
  droit d'écriture sur Booking.** La page est accessible en lecture seule, et
  l'URL de traitement — qui porte le jeton autorisant `?p=mailing_traiter`, seule
  protection de cette route puisqu'elle est appelée sans session par le
  planificateur — y était affichée à côté du bouton. Un compte en lecture pouvait
  donc déclencher les envois. Le jeton n'est plus seulement masqué : il n'est plus
  construit, donc absent de la page.

## [2.3.1] — 2026-08-20

### Modifié
- **Actions groupées (?p=structures)** : les sept « Modifier le/la … » sont
  regroupées derrière une entrée **Modifier…**, qui ouvre un second menu listant
  le champ à changer (statut, flag, ville, département/canton, pays, catégorie,
  connu via). La liste principale passe de douze à cinq entrées, et « Fusionner »
  perd sa précision « (2 sélections ou plus) » — la contrainte reste signalée au
  moment de valider.
- Le bouton d'validation de ces actions devient une **icône** (disquette,
  corbeille ou fusion selon l'action), avec un libellé accessible qui suit :
  « Modifier la sélection » occupait toute la largeur sur un téléphone.
- Formulaire d'ajout d'étiquette d'une ligne : champ et boutons réduits à 26 px
  de haut, à l'échelle des badges qui l'entourent.

### Corrigé
- **Tableau de bord : les tableaux débordaient de leur carte.** Le nom (employé,
  structure) est de longueur libre et ne pouvait pas rétrécir : la mise en page
  automatique élargissait le tableau au-delà du cadre. Cette colonne absorbe
  désormais la place restante et se tronque au besoin. Sur petit écran, les
  marges internes des cellules sont resserrées — elles suffisaient à elles seules
  à faire déborder de 52 px.
- **Barre d'actions groupées sur mobile** : elle était en `flex-wrap: nowrap` et
  dimensionnée à son contenu, si bien que tout se tassait sur une ligne et que le
  champ de saisie devenait inutilisable. Elle s'étale désormais sur la largeur de
  l'écran et revient à la ligne — le champ passe de quelques pixels à 85 % de la
  largeur.
- **Listes de suggestions d'étiquettes** : elles s'ouvraient toujours vers le
  bas, donc hors écran depuis la barre d'actions groupées, fixée en bas. Le sens
  d'ouverture est maintenant décidé par la place réellement disponible — ce qui
  couvre aussi une ligne de tableau en bas de page.

## [2.3.0] — 2026-08-20

### Ajouté
- **Choix du thème** dans Paramètres → Apparence : clair, sombre, ou automatique
  (suit le réglage du système). Réglage commun à l'installation, comme les
  couleurs — rendu côté serveur, donc sans scintillement ni JavaScript.
- **Mode sombre**, appliqué selon ce choix.
  Seule la palette de tokens est redéfinie : aucun composant n'a été retouché,
  ce qui suppose qu'aucune couleur de surface ne soit écrite en dur — quinze
  l'étaient encore et sont devenues des tokens. `tests/theme_test.php` interdit
  la réapparition d'une surface claire en dur, faute silencieuse par nature :
  elle ne se voit que si l'on bascule son système.
- Le logo de la barre latérale suit le thème : la variante « fond sombre »
  remplace la variante « fond clair ». Les deux sont rendues, le CSS choisit —
  seul moyen de rester juste en mode automatique, où le serveur ignore le
  réglage du système.

### Modifié
- Recherche unifiée : une seule requête par source au lieu de deux (le total
  vient d'un `COUNT(*) OVER ()` calculé dans la même passe). Mesuré 3,40 → 1,72 ms
  par source, 7,0 → 4,1 ms sur une recherche complète.
- La respiration horizontale (`--content-pad`) et la largeur du rail
  (`--rail-width`) suivent la fenêtre au lieu d'être figées : à 1024 px, 920 px
  de largeur utile au lieu de 808.

### Corrigé
- **La recherche des listes paginées ne recharge plus la page à chaque lettre.**
  Un délai de 400 ms après la dernière frappe déclenchait une navigation, souvent
  plusieurs fois pendant la saisie d'un seul mot. La recherche part désormais sur
  **Entrée ou clic sur la loupe**. Les listes courtes, elles, continuent de
  filtrer en direct sans aller-retour serveur. Concerne structures, écritures,
  factures, événements et employés.
- Au passage : le clic sur la loupe conservait mal le contexte. Le formulaire ne
  porte que `p`/`vue`/`depuis`, si bien qu'un envoi natif effaçait les filtres de
  colonnes actifs ; il est désormais intercepté comme Entrée, filtres préservés
  et pagination remise en page 1.
- ?p=structures, « Plus de filtres » : le panneau s'ouvrait ~41 px trop à gauche
  (ancré sur la boîte de la barre d'outils, sans tenir compte de son padding) et
  s'affichait dans une carte flottante inutile, posée sur une zone vide. Il
  s'aligne maintenant sur le champ de recherche et n'a plus de cadre — sauf en
  vue carte, où il recouvre réellement la carte et doit rester lisible.

### Performance
- **Logos servis par URL en production** au lieu d'être encodés en base64 dans
  chaque page : ils pesaient 21 Ko compressés par page, soit 52 % du poids d'une
  page de liste. L'hébergeur les renvoie avec un cache immuable d'un an et leur
  nom porte une empreinte — un téléchargement, puis plus jamais. Page de 100
  structures : 40,4 Ko → 21,4 Ko compressés. Le data-URI est conservé en
  développement, où le serveur intégré n'envoie aucun en-tête de cache.
- **Le seuil de bascule liste navigateur/serveur se règle dans Paramètres →
  Serveur** (onglet renommé, il s'appelait « Diagnostic du serveur »), avec le
  volume réel de chaque liste et son mode en regard. Il vivait dans une constante
  du code, donc changer d'avis demandait un déploiement.
- Seuil porté à **4000** (à l'essai) : toutes les
  listes actuelles filtrent et paginent désormais dans le navigateur, sans
  aller-retour. Sur les 2 965 structures : 207 Ko compressés, 268 ms de
  chargement, recherche en 21 ms par frappe.
- **Poids des pages de liste divisé par deux.** Une ligne de `?p=structures`
  pesait 4 462 octets pour 419 octets de texte visible. Les icônes SVG, recopiées
  en entier à chaque occurrence (442 par page pour 30 dessins distincts), passent
  par un sprite ; le formulaire d'ajout d'étiquette, rendu dans chaque ligne avec
  la liste complète des étiquettes alors qu'un seul sert à la fois, devient un
  exemplaire unique déplacé dans la ligne cliquée. Page de 200 structures :
  995 Ko → 494 Ko. Le sprite allège toutes les pages du site, pas seulement les
  listes.

### Notes
- Index de la base : rien à ajouter, mesure à l'appui (requêtes de liste entre
  0,004 et 0,42 ms sur les données réelles). Détail dans `docs/DECISIONS.md`.

## [2.2.0] — 2026-08-19

### Sécurité
- **Politique de sécurité de contenu à nonce** : `script-src` n'accepte plus
  `'unsafe-inline'`, ce qui la rendait largement inopérante contre l'injection de
  script. Chaque `<script>` inline porte désormais un jeton aléatoire par requête ;
  un script injecté, ne pouvant le deviner, est refusé par le navigateur — vérifié.
- Préalable indispensable : les **85 attributs de gestionnaire**
  (`onclick`/`onsubmit`/`onchange`) que portaient les vues ont été supprimés. Un
  nonce ne les couvre pas, ils auraient tous cessé de fonctionner. Ils sont
  remplacés par des comportements déclaratifs (`data-confirm`, `data-print`,
  `data-submit-on-change`, `data-submit-form`, `data-go-on-change`) implémentés en
  écouteurs délégués dans `assets/app.js`.
- `tests/csp_test.php` interdit la réapparition d'un `<script>` sans nonce ou d'un
  attribut de gestionnaire — les deux fautes étant silencieuses à l'écriture.

### Modifié
- README : section Sécurité complétée, et onze affirmations périmées corrigées
  (plancher PHP, longueurs de mot de passe, durées de session, portée de
  l'anti-force-brute, dépendances embarquées, commande de test, mise à jour en un
  clic annoncée à tort comme inactive).

## [2.1.1] — 2026-08-19

### Corrigé
- **`vendor/` exigeait PHP ≥ 8.4.1** alors que le projet annonçait `>= 8.0` :
  résolu sur une machine en 8.5, Composer avait tiré `symfony/intl` et
  `symfony/validator` 8.1 ainsi qu'`endroid/qr-code` 6.1. Sans effet en
  développement ni en production (toutes deux en 8.5), mais le module
  facturation était condamné sur tout hébergement plus ancien.
  `config.platform.php` est désormais figé à `8.3.0`, ce qui force la
  résolution quelle que soit la machine. `sprain/swiss-qr-bill` et TCPDF sont
  inchangés.
- Intégration continue : le workflow était inanalysable (un `:` dans un
  scalaire YAML d'une seule ligne), donc GitHub le refusait avant de démarrer
  le moindre job — la CI livrée en 2.1.0 n'avait jamais tourné. Le détail d'un
  échec est maintenant remonté en annotations, lisibles sans jeton.

## [2.1.0] — 2026-08-18

### Sécurité
- **Fuite de données entre modules sur le tableau de bord** : ses widgets ne
  testaient que `module_actif()`, jamais `peut_lire()` — un compte n'ayant accès
  qu'à un module y voyait malgré tout les fiches de salaire à payer, les factures
  émises et les comptes annuels. Le rail de navigation, lui, vérifiait bien les
  deux. Introduction de `module_accessible()` comme point de vérité unique, et
  alignement de la route comme de la vue.
- Dossier `data/` : `.htaccess` de refus désormais versionné **et** recréé par
  `db()` s'il manque ; `FilesMatch` de la racine élargi aux fichiers sensibles.
- Détection de `APP_ENV` durcie (plus de bascule en `dev` sur un en-tête
  d'hôte falsifiable).
- Politique de sécurité de contenu resserrée ; suppression de la dépendance à
  Google Fonts (police Inter désormais servie depuis le dépôt, `assets/fonts/`)
  — plus aucune requête vers un tiers au chargement d'une page.
- Anti-force-brute étendu au couple e-mail + adresse IP ; `PASSWORD_BCRYPT`
  explicite avec réencodage à la connexion ; installation refusée en production
  sans `SETUP_SECRET` ; liste blanche sur les suppressions référentielles.

### Ajouté
- **Recherche unifiée** (`?p=recherche`, champ sur le tableau de bord) :
  traverse employés, structures, **contacts**, factures, événements et
  spectacles en une seule requête. Multi-mots dans n'importe quel ordre et
  insensible aux accents (« deborde » trouve « déborde »). Chaque source est
  filtrée par `module_accessible()` avant toute requête. Raccourci `/` pour
  atteindre le champ.
- Retour contextuel depuis une fiche vers la recherche d'origine, terme
  conservé (« Recherche « hector » »).
- Intégration continue (`.github/workflows/tests.yml`) et lanceur unique
  `php tests/run.php` : analyse syntaxique de tout le projet + toute la suite.
- Tests d'autorisation des routes, d'idempotence des migrations et de la
  recherche (dont un garde-fou sur le filtrage par droits).
- `docs/DECISIONS.md` : le « pourquoi » des choix structurants et des impasses
  déjà rencontrées.

### Modifié
- **Loupe cliquable sur tous les champs de recherche** : elle soumet le
  formulaire là où il y en a un, rend le focus au champ ailleurs. Le bouton
  « Rechercher » du tableau de bord disparaît, le champ prend toute la largeur.
  Rendu centralisé dans `champ_recherche()`.
- **Paramètres** quitte le rail de navigation pour rejoindre la pastille du
  compte, en bas de la barre latérale : ce n'est pas un module, il n'avait pas
  à en avoir le poids visuel.
- L'icône du tableau de bord porte la couleur principale de l'employeur au lieu
  du gris, via la nouvelle variable `--primary-base` (stable d'un module à
  l'autre, contrairement à `--primary`).
- Export iCal : titre « Artiste (Sous-spectacle) » pour les sous-spectacles.
- `lib/db.php` scindé (`lib/db/schema.php`, `lib/db/migrations.php`) ;
  `texte_sans_accents()` déplacée dans `lib/helpers.php` et exposée à SQLite.
- Images en data-URI mises en cache ; compression et cache long sur les assets ;
  diagnostic OPcache dans Paramètres.

### Ergonomie
- **Marge de pardon de 3 px autour des cases à cocher** : un clic qui tombe
  juste à côté coche quand même, au lieu d'ouvrir la fiche et de faire perdre
  la sélection en cours.
- **Sélection d'une liste conservée** le temps de la session d'onglet : ouvrir
  une fiche puis revenir ne fait plus tout décocher.

### Corrigé
- `tests/facturation_test.php` échouait sur un `pays_liste()` indéfini.

## [2.0.6] — 2026-08-17

### Modifié
- Export iCal : le titre d'un événement rattaché à un sous-spectacle porte
  désormais le nom du spectacle-groupe (l'artiste) suivi du sous-spectacle
  entre parenthèses — ex. « Hector ou rien (Tant qu'on déborde) » au lieu de
  « Tant qu'on déborde » seul. Un spectacle sans parent reste affiché seul,
  comme avant.
- Exports publics JSON/iCal : nouveau champ `spectacle_parent` (nom du
  spectacle-groupe) quand le spectacle de l'événement en a un.

## [2.0.5] — 2026-08-13

### Ajouté
- Formulaire de création de structure (?p=structure) : champs Statut,
  Période et Étiquettes, jusqu'ici seulement disponibles après coup en
  édition. Après création, redirection vers la fiche fraîchement créée
  (plus la liste).
- ?p=structures : petit « + » par ligne pour ajouter une étiquette sans
  ouvrir la fiche.
- Nom/titre d'une ligne de liste cliquable (?p=structures/evenements_liste/
  facturation_liste/fiches) : vrai lien — un clic droit dessus offre
  désormais « Ouvrir dans un nouvel onglet »/« Copier le lien ».

### Modifié
- Longueur minimale du mot de passe : 8 caractères (au lieu de 12).

### Corrigé
- Autocomplétion du champ étiquette (?p=structures, ?p=structure) peu ou
  pas utilisable en mobile (notamment Safari iOS) — remplacée par une liste
  de suggestions entièrement en JS.

## [2.0.4] — 2026-08-13

### Ajouté
- `?p=evenements_json` : CORS (`Access-Control-Allow-Origin: *`) et cache
  HTTP public d'une heure, pour permettre à un site externe de consommer ce
  flux directement via `fetch()` côté client (sans passer par un
  intermédiaire serveur).

### Corrigé
- `?p=evenements_json`/`evenements_ical` : un `spectacle_id` invalide (texte,
  0, négatif) était silencieusement traité comme « aucun filtre » — un
  appelant externe pouvait, par simple faute de frappe, récupérer la
  totalité des événements au lieu du sous-ensemble attendu, sans s'en
  rendre compte. Rejeté explicitement (code 400) désormais.

## [2.0.3] — 2026-08-13

### Modifié
- Tableau de bord : la carte Suisa devient un mini-tableau à 2 lignes (À
  faire/Manquants) avec le nombre et des liens Voir/Exporter par statut
  (Exporter en icône seule) ; la bulle de compteur de la section Événements
  (rail + onglet) reflète désormais les envois « à faire » plutôt que les
  décomptes manquants.

### Corrigé
- Les liens Voir/Exporter Suisa du tableau de bord utilisaient l'ancien
  format de filtre (valeur scalaire), silencieusement ignoré par le filtre à
  cases à cocher de la colonne SUISA (?p=evenements_liste) — la liste
  affichée n'était donc jamais filtrée. Corrigé pour les deux statuts.

## [2.0.2] — 2026-08-13

### Modifié
- Largeur par défaut du champ de recherche des barres d'outils réduite
  (200px → 110px), pour laisser plus de place aux boutons d'action juste à
  côté.
- Mode mobile : le libellé du bouton « Écriture manuelle »
  (?p=compta_ecritures) s'affiche désormais toujours sur deux lignes.

### Corrigé
- Mode mobile : trait gris persistant sous l'onglet actif sur certaines
  pages (Factures, Événements, Structures) — la correction précédente ne
  neutralisait que la couleur de la bordure du bandeau, pas sa largeur, qui
  laissait transparaître un filet flou derrière le fond translucide.
- Mode mobile : les boutons d'action des barres d'outils n'avaient pas
  toujours exactement la même hauteur que le champ de recherche voisin.
- Mode mobile : certaines cartes empilées (ex. ?p=evenement, ?p=structure)
  se retrouvaient collées les unes aux autres sans espace une fois la mise
  en page réduite à une seule colonne.

## [2.0.1] — 2026-08-13

### Corrigé
- Un utilisateur en lecture seule sur un module voyait quand même les
  boutons d'ajout/modification/suppression et les formulaires d'édition en
  ligne sur la quasi-totalité des pages : cliquer dessus était bien
  rejeté côté serveur (aucune donnée n'a jamais pu être modifiée), mais
  l'interface montrait à tort des actions inaccessibles. Chaque contrôle
  d'écriture est désormais masqué (ou remplacé par un message clair sur les
  pages entièrement dédiées à l'édition) selon les droits réels de
  l'utilisateur sur le module concerné.

## [2.0.0] — 2026-08-12

### Modifié
- **Nouvelle navigation** : le menu latéral vertical est remplacé par un rail
  d'icônes de modules (Salaires/Comptabilité/Factures/Événements/Booking),
  chacune ouvrant un bandeau d'onglets pleine largeur pour les pages du
  module (badges de compteur, couleur d'accent propre à chaque module).
  Paramètres et Mailing conservent un second niveau de sous-onglets sur le
  même principe.
- Comptabilité : Comptes bancaires et Plan comptable deviennent des onglets
  de premier niveau (au lieu de raccourcis dans Comptes annuels).
- Filtres de liste (fiches, structures, événements, écritures, factures,
  mailing) : les anciens formulaires de filtre sont remplacés par des
  panneaux de cases à cocher multi-sélection avec pastilles amovibles.
- Listes et tableau de bord en pleine largeur, fond blanc continu jusqu'en
  bas de page, pagination centrée, échelle typographique unifiée en 6
  tailles sémantiques, mise en page responsive du tableau de bord et des
  toolbars sur mobile.
- Fond d'écran par défaut calculé automatiquement (vagues dérivées des
  couleurs employeur), sur la connexion comme sur les pages connectées ;
  une image de fond personnalisée (?p=apparence) reste prioritaire si
  configurée.

### Corrigé
- Débordement horizontal de la pagination et régressions diverses de la
  toolbar unifiée (dropdowns, filtres perdant `?depuis=`, avertissement
  « Undefined array key » sur une fiche sans lignes personnalisées).
- `nav_groupe_actif()` : `compta_comptes`, partagé entre Comptabilité et
  Factures, met désormais en évidence Comptabilité par défaut (au lieu de
  Factures) quand aucun contexte de provenance n'est précisé.

## [1.37.0] — 2026-08-05

### Modifié
- Rafraîchissement visuel (CSS uniquement, `assets/app.css`) :
  - Chevron personnalisé sur tous les `<select>` du site (remplace la flèche native de l'OS, incohérente entre navigateurs) — SVG inline, sans bibliothèque externe.
  - Transition douce à l'ouverture d'une carte en édition (crayon cliqué) et sur le survol des lignes de tableau, au lieu d'une bascule instantanée.
  - Un peu plus d'air dans les tableaux de fiche (`.kv-table` — Informations générales, Historique, etc.) ; les tableaux de liste ne sont pas concernés (densité conservée).

## [1.36.3] — 2026-08-05

### Modifié
- `?p=structures` : tri alphabétique ignorant désormais un article initial (« le/la/les/l' », apostrophe droite ou courbe) — ex. « Le 35 » se classe à « 35 », « L'Alibi » à « Alibi ».

## [1.36.2] — 2026-08-05

### Ajouté
- `?p=structure` : le champ « Dernier contact » du tableau récapitulatif de la carte Historique est désormais éditable manuellement, en plus de « Connu via » (sera écrasé par la prochaine prise de contact enregistrée automatiquement — comportement voulu, simple rattrapage).

## [1.36.1] — 2026-08-05

### Ajouté
- `?p=structure` : le champ « Connu via » du tableau récapitulatif de la carte Historique est désormais éditable (crayon dédié), via une nouvelle route `?p=structure_via`.

### Corrigé
- La carte « Informations générales » ne portait plus le champ « Connu via » depuis la 1.34.0 (déplacé vers Historique) mais l'enregistrement de cette carte réinitialisait quand même `structures.via` à vide à chaque sauvegarde (champ absent du formulaire). Champ préservé via un champ caché.

## [1.36.0] — 2026-08-05

### Ajouté
- `?p=structures` : nouvelle colonne « Contact » listant les personnes de contact liées à chaque structure ; ces noms sont désormais aussi pris en compte par la recherche générale (liste et carte).

### Corrigé
- `.tiny` : une règle CSS orpheline du même nom (10.5px, plus utilisée nulle part) entrait en conflit avec la classe introduite en 1.33.2 (10px) et gagnait la cascade — les colonnes « Structures liées »/« Dernier contact » de `?p=structures` s'affichaient donc toujours à 10.5px. Règle orpheline supprimée.

## [1.35.0] — 2026-08-05

### Ajouté
- Tableau de bord : nouvelle section « Suisa » indiquant le nombre d'envois Suisa à faire (événements au statut SUISA « à faire »), avec un bouton pour voir la liste filtrée et un bouton d'export SUISA direct.

## [1.34.0] — 2026-08-05

### Modifié
- `?p=structure` : refonte de la carte « Historique », qui affiche désormais en tête un tableau récapitulatif (Connu via / Dernier contact / Dernière modification) — le champ « Connu via » (auparavant dans « Informations générales », son champ d'édition reste inchangé) et le nombre d'entrées affichées directement passe de 3 à 2 (avec « Voir les X précédentes » pour le reste).

## [1.33.2] — 2026-08-05

### Modifié
- `?p=structures` : les colonnes « Structures liées » et « Dernier contact » passent de `.small` (12.8px) à une nouvelle classe `.tiny` (10px), encore plus discrètes.

## [1.33.1] — 2026-08-01

### Modifié
- `?p=structures` : contenu plus petit pour les colonnes « Structures liées », « Factures liées » et « Dernier contact » ; titres plus petits pour « Statut », « Structures liées » et « Dernier contact » ; ajout d'un `title`/`aria-label` sur les icônes « Factures liées » et « Événements liés » (colonnes sans libellé visible jusqu'ici).

## [1.33.0] — 2026-08-01

### Retiré
- `structures.type` (`organisation`/`particulier`) : jamais utilisé en pratique, la catégorie suffit. Retiré de la fiche structure (`?p=structure`), du bulk-edit (`?p=structures`), des formulaires de création rapide de structure (facture, carte Organisation d'un événement) et de l'export CSV SUISA (colonne « Organisateur — Type »). Migration 67.

### Corrigé
- Import de factures historiques (`importer_factures_historique()`) : la création automatique d'une structure manquante référençait encore la colonne `structures.actif`, supprimée par une migration précédente (unification du statut) — aurait provoqué une erreur SQL fatale à la prochaine utilisation.

## [1.32.2] — 2026-08-01

### Modifié
- `?p=dev` → Incohérences → « Correspondances trouvées » : la date et la structure proposée sont désormais des liens (vers l'événement et la fiche structure) ; colonne renommée « Organisateur proposé » (plus de distinction lieu/organisateur).

## [1.32.1] — 2026-08-01

### Corrigé
- Fusion de structures (`?p=structures` → « Fusionner », et l'outil « Doublons exacts » de `?p=dev`) : les factures étaient déjà réaffectées à la structure conservée, mais pas les événements liés (`evenement_structures`) — ils restaient à tort attachés à la structure supprimée. Le marquage « à facturer » (référence facture/SUISA) est préservé en cas de conflit (événement déjà lié aux deux structures fusionnées). Le nombre d'événements liés est aussi affiché dans l'écran de choix de la structure à conserver.

## [1.32.0] — 2026-08-01

### Modifié
- `?p=evenement`, carte « Organisation » : « Lieu(x) » et « Organisateur(s) » sont fusionnés en une seule liste de structures liées, sans sous-titre — plus de distinction de rôle entre les deux. Une structure peut être marquée « à facturer » (icône étoile, une seule à la fois) : c'est elle qui sert de référence au pré-remplissage facture et à l'export CSV SUISA (comportement inchangé pour ces deux fonctionnalités).
- Migration 66 : fusionne les tables `evenement_lieux`/`evenement_organisateurs` en une seule `evenement_structures` (avec la marque « à facturer ») ; `evenements.lieu_id` est retiré (`organisateur_structure_id` est conservé, désormais dérivé de la structure marquée « à facturer »).

## [1.31.0] — 2026-08-01

### Modifié
- `?p=structure` : réorganisation des colonnes pour hiérarchiser l'essentiel — colonne 1 : Statut puis Informations générales (le champ le plus consulté passe avant les cartes de relations/activité) ; colonne 2 : Structures liées, Événements, Contacts ; colonne 3 inchangée (Localisation, Historique).
- La carte « Période » est fusionnée dans « Informations générales », juste avant Remarques : les lignes Réalisation et Préparation affichent chacune indépendamment « Toute l'année » quand ses propres mois ne sont pas renseignés (au lieu d'un message global valable seulement si les 4 champs étaient vides).

### Retiré
- Route `?p=structure_periode` et `route_structure_periode()` : la sauvegarde de la période est désormais intégrée à `route_structure()`, dans le même formulaire que le reste des informations générales.

## [1.30.3] — 2026-08-01

### Corrigé
- `?p=structures` : la colonne « Événements » ne comptait que les événements directement rattachés à la structure, pas ceux de ses structures liées qu'elle organise (structure_organisateurs, sens « organise ») — un organisateur dont les événements sont portés par ses salles/festivals liés apparaissait à tort à 0.

## [1.30.2] — 2026-08-01

### Corrigé
- `?p=evenement`, carte « Organisation » : le sélecteur de lieu ne réagissait à rien (focus/frappe/clic) tant que sa requête `?p=lieux_options` n'avait pas abouti en arrière-plan, obligeant à refocaliser le champ 2-3 fois avant que l'ajout ne fonctionne — le widget de recherche (`lassoInitCatSearch()`) est désormais actif dès le premier focus, la liste se remplissant ensuite dessous.
- `?p=evenement`, carte « Organisation » : le sélecteur d'organisateur excluait les structures au statut « inactif », qui restent pourtant des organisateurs valables pour un événement déjà survenu.

## [1.30.1] — 2026-08-01

### Ajouté
- Fiche structure, carte « Informations générales » : jauge min/max éditables (déjà utilisées comme critères de filtre, mais jamais saisissables depuis la fiche jusqu'ici).

## [1.30.0] — 2026-08-01

### Retiré
- `?p=structures`, action groupée « Transformer en salle/festival d'un organisateur » (et toute la fonctionnalité associée : route, page, `structure_transformer_en_lieu()`).

## [1.29.3] — 2026-08-01

### Corrigé
- Vues carte : régression de la 1.29.2 — les villes déjà en cache sous leur ancienne clé accentuée (ex. « Genève », « Neuchâtel ») n'étaient plus retrouvées après le repli des accents dans `geocodage_cle()` et disparaissaient de la carte au lieu de fusionner avec leur doublon. Migration 65 : reclé les lignes déjà en cache avec la nouvelle formule.

### Modifié
- Vues carte : pastilles en couleur de mise en évidence (bleu) au lieu de la couleur neutre.

## [1.29.2] — 2026-08-01

### Modifié
- Vues carte (`?p=structures`/`?p=evenements&vue=carte`) : pastilles toutes de la même couleur, sans nombre affiché, différence de taille resserrée (14-22 px) entre un point simple et un point regroupant plusieurs fiches.

### Corrigé
- Géocodage (`lieux_geocodage`) : une même ville saisie avec ou sans accent sur des fiches différentes (« Chambéry »/« Chambery », « Mâcon »/« Macon »…) était géocodée séparément et affichait deux repères sur la vue carte au lieu d'un seul — la clé de cache replie désormais les accents (`texte_sans_accents()`). Filet de sécurité complémentaire dans `carte_points_grouper()` : deux points qui convergent malgré tout vers les mêmes coordonnées (ex. canton renseigné sur une fiche, vide sur une autre pour la même ville) sont fusionnés à l'affichage.

## [1.29.1] — 2026-08-01

### Modifié
- Vues carte (`?p=structures`/`?p=evenements&vue=carte`) : les points regroupant plusieurs fiches (même ville) s'affichent désormais en pastille plus grande, en couleur d'accent, avec le nombre de fiches — au lieu d'un simple repère identique quel que soit le nombre d'éléments.

## [1.29.0] — 2026-08-01

### Ajouté
- `?p=structures` : nouveau filtre « Avec événements liés » (Plus de filtres).

### Corrigé
- `?p=dev`, Incohérences → « Événements sans lieu rattaché » : la détection de correspondances ne considérait que les structures dont la sous-catégorie est marquée « booking », comme la recherche de lieu de la fiche événement (voir 1.28.1) — même correction, toutes les structures sont désormais candidates.

## [1.28.1] — 2026-08-01

### Corrigé
- Fiche événement, recherche de lieu (création et carte « Organisation ») : ne retrouvait que les structures dont la sous-catégorie est marquée « booking », excluant des lieux réels catégorisés autrement (ex. structure classée « Organisateur »). Recherche désormais non filtrée sur toutes les structures, comme pour la recherche d'organisateur.

## [1.28.0] — 2026-08-01

### Modifié
- Fiche structure, carte « Historique » : n'affiche plus que les 3 dernières entrées par défaut, avec un lien « Voir les … précédentes » pour dérouler le reste.
- Fiche structure, carte « Événements » : affiche le nom du spectacle-groupe en priorité (avec la feuille en petit dessous si distincte) plutôt que systématiquement la feuille ; retrait de la ligne de localisation de l'événement (redondante avec la page de la structure).

## [1.27.0] — 2026-08-01

### Retiré
- Distinction « catégorie organisateur » (`structure_categories.est_organisateur`, case à cocher de Paramètres → Catégories) et l'auto-groupement organisateur↔lieu qu'elle pilotait à l'import CSV (détection « Festival X (Asso Y) », étape « Regrouper » de l'assistant d'import) : chaque ligne s'importe désormais comme une structure indépendante, le rattachement se fait ensuite à la main sur la fiche (carte « Structures liées »).
- Colonne d'import CSV « Organisateur » (asso mère), devenue sans effet.

### Modifié
- `?p=structure`, carte « Structures liées » : les deux rôles « Organise » / « Organisée par » restent distincts, mais leurs deux champs de recherche affichent désormais exactement les mêmes structures (plus de filtre différent entre les deux).

## [1.26.0] — 2026-08-01

### Ajouté
- `?p=structure` : nouvelle carte « Période » sous « Informations générales » (module booking) — case « Toute l'année » par défaut, ou mois de début/fin de réalisation et de préparation. Aucune colonne dédiée pour la case : son état est déduit des 4 champs de mois (tous vides = toute l'année).

## [1.25.2] — 2026-08-01

### Corrigé
- **Urgent** : `migration_63` (statut de structure unifié, v1.25.0) plantait l'application entière sur les hébergements dont le SQLite lié à PHP est antérieur à 3.35 (`ALTER TABLE ... DROP COLUMN` non supporté — « near "DROP": syntax error », constaté en prod). La suppression des colonnes `actif`/`desinscrit` (déjà remplacées par `statut`, backfill non affecté) est maintenant best-effort : si indisponible, ces colonnes restent en base, inertes, sans bloquer le démarrage.

## [1.25.1] — 2026-08-01

### Corrigé
- Icônes seules (colonne Statut de `?p=structures`, en-têtes Factures/Événements…) : alignement vertical légèrement décalé vers le haut (icône SVG en `vertical-align: baseline` par défaut) — corrigé en `middle`.
- Badge « désinscrit » d'un contact (fiche structure) : majuscule (« Désinscrit »).

## [1.25.0] — 2026-08-01

### Ajouté
- Statut de structure unifié (« Contact privilégié », « Actif », « Ne pas contacter », « Inactif ») remplaçant les deux cases à cocher séparées « Active » et « Désinscrite du mailing ». Nouveau bouton « Contact privilégié » (cœur rose) dans le sélecteur de statut de `?p=structure`, en premier.
- `?p=structures` : colonne « Statut » (icône seule) en première position, filtre « Contacts privilégiés », action groupée « Modifier le statut ».

### Modifié
- Migration des données existantes : Active + non désinscrite → Actif ; Active + désinscrite → Ne pas contacter ; non active → Inactif (aucune fiche existante n'obtient « Contact privilégié » automatiquement).
- Le badge « Désinscrit » d'un contact (fiche structure) s'écrit désormais avec une majuscule.

## [1.24.8] — 2026-08-01

### Ajouté
- `?p=parametres_structures` : nombre de structures par catégorie/sous-catégorie, avec lien vers la liste filtrée correspondante.

### Modifié
- `?p=structures` : les colonnes « Lieux » et « Structures liées » sont fusionnées en une seule colonne « Structures liées », chaque entrée avec une icône selon le sens de la relation et un lien vers la fiche.

## [1.24.7] — 2026-08-01

### Ajouté
- `?p=structures` : statut « Ne pas contacter » (active mais désinscrite du mailing) dans le filtre Statut.
- `?p=evenements_liste&vue=carte` : lien « Voir la liste » vers les événements pas encore localisés (comme structures/lieux).

### Retiré
- `?p=structures` : filtre « Type de lieu lié » (« Plus de filtres »).

## [1.24.6] — 2026-08-01

### Ajouté
- `?p=structures` : nouvelle colonne « Structures liées » (organisateur(s) de la structure, sens inverse de la colonne « Lieux »).

### Modifié
- `?p=structures` : l'indicateur « désinscrit » (mailing) est déplacé de la colonne Nom vers la colonne Tags, avec une icône enveloppe barrée.

## [1.24.5] — 2026-08-01

### Corrigé
- Import CSV (carnet d'adresses, fiches, écritures, événements) : un fichier exporté en Windows-1252 (« CSV » sous Windows sans choix explicite d'encodage — cas fréquent) cassait silencieusement tout caractère accentué, en-têtes de colonnes comme valeurs (mb_strtolower()/json_encode() sur de l'UTF-8 invalide). Le contenu est désormais normalisé en UTF-8 à la lecture (`normaliser_encodage_utf8()`, `lire_fichier_importe()`, lib/helpers.php), avec repli sur Windows-1252 quand ce n'est pas déjà de l'UTF-8 valide.

## [1.24.4] — 2026-07-31

### Corrigé
- Padding du bas des cartes visuellement plus grand que celui du haut : les lignes répétées (`.linked-add`, `.tags-liste`, `.contact-row`) espaçaient via un `margin-bottom` qui s'ajoutait au padding de la carte quand la ligne se trouvait être la dernière — y compris quand seul un formulaire masqué (`.edit-only`, `[hidden]`) suivait, cas où un simple `:last-child` CSS ne fonctionne pas (il cible cet élément caché dans le DOM, pas la dernière ligne visible). La marge migre désormais vers le haut de l'élément suivant (sans effet sur un élément `display:none`), et un `<p>` terminant une carte (« Aucun contact. », etc.) ne porte plus sa marge par défaut du navigateur.

## [1.24.3] — 2026-07-31

### Corrigé
- Carte « Statut » (fiche structure) : les jonctions entre les 3 boutons du sélecteur segmenté n'étaient pas des lignes droites (chaque `<button>` hérite d'un `border-radius` individuel du style de bouton par défaut du site, créant une légère courbure interne à chaque coin — invisible avec le `<label>` utilisé par les autres sélecteurs segmentés). `.seg-btn` réinitialise désormais aussi `border-radius: 0`, seul le conteneur `.seg-picker` arrondissant la silhouette globale.

## [1.24.2] — 2026-07-31

### Modifié
- Carte « Statut » (fiche structure) : le champ « Ajouter une étiquette » ne s'affiche plus en permanence, mais derrière un petit « + » à la suite des étiquettes existantes (bouton `.badge`, réutilise le délégué `data-show`/`data-hide` déjà en place).

## [1.24.1] — 2026-07-31

### Ajouté
- Fiche structure, carte « Informations générales » : le champ Remarques, s'il dépasse 200 caractères, est tronqué avec un lien « voir tout » qui affiche le texte complet en un clic (sans recharger la page). Mécanisme générique (`.voir-tout-btn`, `assets/app.js`), réutilisable pour d'autres champs longs.

## [1.24.0] — 2026-07-31

### Ajouté
- ?p=structures : les badges d'étiquette (colonne Tags) reprennent la couleur choisie dans ?p=parametres_tags. La recherche texte (champ de la liste et de la vue carte) porte désormais aussi sur les étiquettes.

### Corrigé
- `?p=structures&non_localises=1` réaffichait à tort des fiches déjà géolocalisées avec succès : le `LOWER()` intégré de SQLite ne repasse en minuscule que l'ASCII (« GENÈVE » restait « genÈve »), alors que la clé de cache (`lieux_geocodage.cle`) est construite en PHP via `mb_strtolower()` (Unicode complet) — toute ville saisie avec une majuscule accentuée ne matchait donc jamais son entrée de cache. Nouvelle fonction SQLite `LOWER_UTF8()` (enregistrée dans `db()`), utilisée par `geocodage_non_localises_where()`/`geocodage_villes_manquantes()`.
- Renommer un pays (?p=parametres_pays) rendait orphelines les entrées de cache de géocodage des structures concernées (le pays fait partie de la clé) : ajout de la propagation vers `lieux_geocodage.cle`.
- Carte « Statut » (fiche structure) : bordures et ombre bleues parasites sur les 3 boutons du sélecteur segmenté (le bouton `<button>` hérite du style de bouton par défaut du site, contrairement au `<label>` utilisé par les autres sélecteurs segmentés) — `.seg-btn` réinitialise désormais explicitement `border`/`box-shadow`.

## [1.23.1] — 2026-07-31

### Modifié
- Fiche structure, carte « Statut » : le bouton à bascule cyclé devient un sélecteur segmenté horizontal (3 icônes, même style que le champ Type de « Informations générales ») — on clique directement l'état voulu au lieu de cycler. `route_structure_statut()` reçoit désormais l'état ciblé (`etat`) plutôt que de calculer le suivant.
- ?p=parametres_tags : le crayon révèle maintenant les champs éditables (nom + couleur) et les actions Enregistrer (mis en évidence, en grand), Supprimer (petite poubelle rouge) et Annuler (croix, restaure les valeurs d'origine) — au lieu d'un formulaire toujours visible.

## [1.23.0] — 2026-07-31

### Modifié
- Fiche structure, carte « Statut » : les cases « Structure active »/« Désinscrite du mailing » sont remplacées par un bouton à bascule (icône) en haut à droite du titre, cyclant Actif (vert) → Ne pas contacter (rouge, active mais désinscrite) → Inactive (gris, toujours désinscrite) → Actif. AJAX (comme le marquage rapide étoile/cœur), sans rechargement de page. Nouveaux helpers `structure_statut_toggle_html()` (lib/helpers.php) et `lassoInitStatutToggle()` (assets/app.js).

## [1.22.0] — 2026-07-31

### Ajouté
- Couleur d'étiquette (?p=parametres_tags) : chaque étiquette de structure peut désormais avoir sa propre couleur (sélecteur natif), avec aperçu du badge dans la liste. La couleur choisie est reprise sur les badges d'étiquettes de la fiche structure (`structure_tags.couleur`, migration_62).

## [1.21.7] — 2026-07-31

### Corrigé
- Fiche structure (?p=structure), carte « Informations générales » : enregistrer renvoyait vers la liste des structures au lieu de rester sur la fiche (`redirect('structures')` inconditionnel après une modification).

### Modifié
- Renommage du titre (fiche structure) : le bouton Enregistrer utilise désormais la couleur de mise en évidence, comme les autres boutons Enregistrer de la fiche (il était resté en style « ghost »).

## [1.21.6] — 2026-07-31

### Modifié
- Fiche structure (?p=structure) : le titre de l'onglet affiche le nom de la structure au lieu de « Modifier la structure ».

## [1.21.5] — 2026-07-31

### Modifié
- Carte « Événements » de la fiche structure : chaque ligne devient une puce de date façon calendrier (jour + mois abrégé, année en dessous), avec le spectacle et, en dessous, la ville et la structure liée (icône blocs/bâtiment). Nouvel helper `mois_abrege()` (`lib/helpers.php`).

## [1.21.4] — 2026-07-31

### Modifié
- Carte « Événements » de la fiche structure : inclut désormais aussi les événements des structures liées (organise/organisée par), avec le nom de la structure et une petite icône (blocs/bâtiment) indiquant le sens. Un événement lié à la fois à la structure et à une (ou plusieurs) structure(s) liée(s) n'apparaît qu'une seule fois.

## [1.21.3] — 2026-07-31

### Modifié
- Carte Contacts (fiche structure) : « Aucun contact. » ne s'affiche plus à tort quand seuls des contacts de structures liées existent ; le nom de la structure liée porte désormais une petite icône (blocs/bâtiment, même convention que « Structures liées ») indiquant le sens du lien.



### Corrigé
- `?p=dev` plantait (« no such table: lieux ») : la détection des grandes régions (`GRANDE_REGION_TABLES`) référençait encore la table `lieux`, supprimée en v1.21.0 (fusion lieux→structures). Nettoyage complémentaire d'une valeur par défaut similaire dans `geocodage_villes_manquantes()`.

### Modifié
- Fiche structure (?p=structure), carte « Structures liées » : en lecture, les libellés « Organise »/« Organisée par » disparaissent au profit d'une icône devant chaque nom (blocs pour « organise », bâtiment pour « organisé par ») ; le message « Aucun(e) … lié(e) » ne s'affiche plus quand l'autre sens a au moins un lien.
- La carte « Événements » de la fiche structure devient une carte séparée (elle était auparavant fondue dans « Structures liées ») ; icône et puces retirées, texte en taille standard.
- Carte « Contacts » de la fiche structure : affiche désormais aussi les contacts des structures liées (organise/organisée par), à la suite des contacts propres, avec lien vers leur fiche.

## [1.21.1] — 2026-07-31

### Modifié
- Menu latéral simplifié : « Factures » rejoint la section Comptabilité, « Structures » rejoint la section Événements (entre Événements et Spectacles). Les sections dédiées « Facturation » et « Booking » disparaissent (leur seul contenu restant, Mailing, est déjà masqué).

## [1.21.0] — 2026-07-30

### Modifié
- **Fusion des lieux dans les structures** : le module booking ne distingue plus « lieu » et « structure » comme deux tables séparées — un lieu était, dans l'immense majorité des cas, une pure duplication d'une structure déjà existante (même nom, même ville). Une structure peut désormais être marquée comme un type de lieu bookable (`structure_categories.est_booking` : Salle, Festival, Théâtre, MJC, Médiathèque, SMAC, Café-concert, Saison culturelle, etc.) directement via sa sous-catégorie, sans fiche dupliquée.
- Le lien « est organisé par » devient un lien many-to-many **structure à structure** (`structure_organisateurs`), remplaçant l'ancien lien lieu→structure. Fiche structure (?p=structure) : la carte « Lieux liés » devient **« Structures liées »** et fonctionne dans les deux sens (« organise » / « est organisée par »), chaque sens avec sa propre recherche et création à la volée.
- Le champ « dernier concert (ou diffusion) » (`dernier_concert_le`), déjà existant, est maintenant recalculé automatiquement à partir des événements liés à une structure (création, modification de date), en plus de la saisie manuelle.
- Import CSV, doublons, Dev (rattachement automatique événements↔lieux, mise à jour des dates) : adaptés au nouveau modèle.

### Supprimé
- Tables `lieux`, `structure_lieux`, `lieu_categories` (migrations 59 à 61 — les données ont été fusionnées dans `structures` au préalable ; sauvegarde automatique de la base avant suppression). Menu « Lieux », page Paramètres > Lieux (catégories).

## [1.20.1] — 2026-07-30

### Modifié
- Fiche structure (?p=structure), carte Contacts : les badges (administration/booking/désinscrit) s'affichent désormais juste après le nom du contact plutôt qu'en fin de ligne.
- Fiche structure, carte « Lieux liés » : fond légèrement teinté (couleur de mise en évidence), transparent et flouté, pour la distinguer visuellement des autres cartes (`.card-lieux-liees`, `assets/app.css`).

## [1.20.0] — 2026-07-30

### Ajouté
- **Fiche structure (?p=structure) réorganisée en 3 colonnes de cartes indépendantes** : colonne 1 (Lieux liés puis Informations générales), colonne 2 (Statut puis Contacts), colonne 3 (Localisation puis Historique) — chaque colonne a sa propre hauteur, sans forcer l'alignement des cartes en ligne (`.card-columns`/`.card-col`, `assets/app.css`).
- **Carte « Localisation » dédiée sur la fiche structure** (adresse postale complète : rue, NPA, localité, département/canton, région, pays), même apparence que la carte « Localisation » de la fiche événement — nouvelle route `route_structure_localisation()`. Les Coordonnées ne sont plus enregistrées par `route_structure()` que si le module booking est inactif ou inaccessible en lecture (auquel cas la fiche garde un seul cadre, sans carte séparée).
- Icône crayon → croix (annuler) pendant l'édition des sections « Lieux liés » et « Contacts » ; icône dédiée (unlink) pour délier un lieu, plutôt qu'une croix générique ; icône (link) sur le bouton « Lier ».

### Corrigé
- **Mini-carte de localisation invisible une fois une ville géocodée** (`?p=structure`/`?p=evenement`, carte « Localisation ») : la carte Leaflet, positionnée en absolu, ne donnait aucune hauteur à son cadre parent — elle restait présente dans le DOM mais à hauteur nulle. Hauteur minimale ajoutée sur `.card.card-flush` dès qu'une mini-carte y est présente.

## [1.19.1] — 2026-07-30

### Ajouté
- **Carte lecture/édition sur la fiche structure** (?p=structure) : Catégorie, Type, Connu via, Coordonnées, Site web et Remarques s'affichent désormais en lecture par défaut, avec un bouton crayon (→ enregistrer/annuler) pour les modifier — même mécanique que les cadres de la fiche événement. Cette mécanique (`.card-editable`/`.card-disp`/`.card-edit`) est désormais partagée dans `assets/app.js` plutôt que dupliquée par page.

## [1.19.0] — 2026-07-30

### Ajouté
- **Effets « clair » et « flouté » pour l'image de fond** (Paramètres → Apparence, cases à cocher combinables) : adoucit/éclaircit et/ou floute l'image pour préserver la lisibilité du contenu par-dessus. Implémenté via un `::before` dédié (jamais un filter/backdrop-filter sur `<body>` lui-même — cassait déjà les éléments `position:fixed` par le passé, voir commentaire historique dans app.css).
- **Bouton « Supprimer l'image de fond »** (Paramètres → Apparence) : revient au fond par défaut de l'application ; n'apparaît que si une image personnalisée est active. Route dédiée (`route_apparence_fond_supprimer()`), n'affecte ni les couleurs ni les effets clair/flouté.

## [1.18.2] — 2026-07-30

### Modifié
- **Bandeau d'en-tête (`.page-head-band`)** : fond blanc plein remplacé par le même fond translucide flouté que le bandeau du mode carte (`.blur-glass`), sur toutes les pages qui l'utilisent (Fiches de salaire, Écritures, Factures, Paramètres…) — laisse transparaître l'image de fond de l'application (Apparence) au lieu de la masquer complètement.

## [1.18.1] — 2026-07-30

### Corrigé
- **Image de fond personnalisée invisible sur les pages de l'application** (n'apparaissait que dans l'aperçu de Paramètres → Apparence) : le chemin était résolu par rapport à `assets/` (`assets/uploads/…`, inexistant) au lieu de la racine du site. En cause : une URL relative portée par une variable CSS (`--fond-url`) se résout par rapport à la feuille de style où elle est *utilisée* (`assets/app.css`), pas où elle est déclarée. Remplacé par une règle `body.has-sidebar{background-image:…}` posée directement dans le `<style>` inline de la page (`couleurs_css_vars()`), où les chemins relatifs se résolvent normalement par rapport à la page — comme partout ailleurs (logos, etc.).

## [1.18.0] — 2026-07-30

### Ajouté
- **Choix de l'image de fond** (Paramètres → Apparence) : une image personnalisée (PNG/JPG/GIF/WebP, 2 Mo max) peut désormais remplacer le fond `assets/fond.jpg` par défaut, sur toutes les pages de l'application hors connexion. Même traitement que les logos employeur (upload validé par `getimagesize()`, stocké dans `uploads/`, ancien fichier supprimé au remplacement) ; `param_fond()` (lib/helpers.php) et `--fond-url` (variable CSS injectée par `couleurs_css_vars()`) fournissent le chemin actif partout où il est utilisé.

## [1.17.5] — 2026-07-30

### Ajouté
- **Carte « Informations » teintée selon le statut** (?p=evenement) : fond très légèrement teinté (vert pour confirmé, gris pour annulé, ambre pour option — mêmes couleurs que l'icône de statut), à un pourcentage assez faible pour rester discret sur toute la carte. Même correctif de spécificité CSS que `.card-flush` (sélecteur à deux classes, sinon écrasé par `.card`).

## [1.17.4] — 2026-07-30

### Modifié
- **Carte « Localisation » (?p=evenement)** : l'en-tête flottant (ville/canton/région + crayon) a désormais le même padding (26px) que les autres cadres de la page, au lieu d'un padding plus serré — la réserve de hauteur pour le formulaire d'édition et le message « ville non géocodée » est ajustée en conséquence.

## [1.17.3] — 2026-07-30

### Modifié
- **Fiche événement (édition), derniers réglages d'affichage** : la date (carte Informations) et le nom de ville (carte Localisation) reprennent le style du titre de page (dégradé de couleur, gras, 32px) plutôt qu'une taille ad hoc. Édition de la carte Informations : un champ par ligne au lieu de plusieurs colonnes. Statut et audience affichent désormais leur texte à côté de l'icône (plus icône seule). Carte SUISA : la case « s'applique » est en haut à droite du cadre (plus dans le formulaire) ; « Envoyée à » et « Date d'envoi » sur une ligne, « Date du décompte » sur la suivante.

### Modifié
- **Fiche événement (édition), suite des finitions** : boutons raccourcis en un mot (« Créer », « Ajouter », « Lier » — ce dernier avec une icône de lien) ; carte SUISA renommée en « SUISA » et sa case à cocher en « s'applique ». Carte « Informations » sans titre de cadre : la date (grande, en gras, colorée) et le spectacle (gras) en tiennent lieu, suivis d'un tableau Statut/Audience/Salle à afficher/Festival à afficher/Lien/Remarques ; le crayon/enregistrer/annuler flottent désormais en haut à droite de la carte (superposés) plutôt que dans une ligne d'en-tête dédiée, pour que la date démarre tout en haut sans vide au-dessus. La carte « Localisation » est désormais juste après « Informations » (avant « Organisation ») ; le nom de la ville y est mis en valeur (même taille que la date) et son en-tête flottant colle enfin aux bords de la carte (correctif : `.card-flush` était écrasé par le `padding: 26px` de `.card`, même spécificité CSS, faute d'un sélecteur à deux classes). En édition de la localisation, ville et département/canton sur une ligne, région et pays sur la suivante. Le titre de page (« date : spectacle, ville ») est retiré (redondant avec la carte Informations) ; le bouton Supprimer rejoint le lien de retour sur la même ligne.

## [1.17.1] — 2026-07-30

### Modifié
- **Fiche événement (édition), finitions** : les boutons « enregistrer »/« annuler » remplacent désormais le crayon au même endroit (en haut à droite du cadre), en icônes seules (disquette/croix). La carte « Localisation » n'a plus de titre ni de marge interne : la carte géographique occupe tout le cadre, surmontée d'un en-tête flottant translucide flouté (ville, drapeau, canton, région — même style que le bandeau du mode carte, désormais factorisé dans `.blur-glass`). Dans la carte « Informations », « Type d'audience » devient « Audience » et son statut « Public »/« Privé »/« Non répertorié » comme le statut de l'événement (« Confirmé »/« Annulé »/« Option ») s'affichent en icône seule (statut coloré : vert/gris/ambre).

## [1.17.0] — 2026-07-30

### Ajouté
- **Refonte de la fiche événement (édition)** : titre remplacé par « date : spectacle, ville » ; les informations (date, spectacle, statut, type d'audience, salle/festival à afficher, lien, remarques), l'organisation (lieux et organisateurs) et la localisation (ville, département/canton, région, pays + carte) sont désormais regroupées dans 3 cadres en lecture seule par défaut (crayon → édition → enregistrer/annuler), affichés côte à côte sur une grille de 3 (comme le second rang suivi SUISA / comptabilité analytique / factures liées) ; les cadres Employés et le reste restent inchangés.
- **Lieux et organisateurs multiples par événement** : un événement peut désormais être rattaché à plusieurs lieux et plusieurs organisateurs (cadre « Organisation », puces ajoutables/retirables, un seul enregistrement groupé) — auparavant limité à un seul de chaque. Les anciennes colonnes `lieu_id`/`organisateur_structure_id` sont conservées en miroir du premier lien (aucun autre écran à adapter : fiche lieu/structure, pré-remplissage facture, export SUISA continuent de fonctionner tels quels).

## [1.16.1] — 2026-07-30

### Corrigé
- **Numéros de fiche non cliquables** dans les tableaux « Doublons exacts » et « Doublons de lieux soupçonnés » (onglet Incohérences) : les `#id` (conservée/supprimée(s)) sont désormais des liens vers la fiche structure/lieu correspondante.

## [1.16.0] — 2026-07-30

### Ajouté
- **Résumé en tête de l'onglet Incohérences** : nombre d'éléments détectés par outil (doublons exacts, doublons de lieux soupçonnés, grandes régions à déduire, événements sans lieu), chacun avec un lien direct vers sa section.
- **Doublons de lieux soupçonnés** (nouvel outil) : repère les lieux d'une même structure partageant le même nom et la même ville mais classés sous un type différent (ex. « Salle » vs « Association ») — souvent la même entité mal classée deux fois. Distinct des doublons exacts (qui exigent un type identique), avec sa propre sélection par case à cocher et fusion (réutilise `doublons_fusionner_lieux()`).

## [1.15.2] — 2026-07-30

### Corrigé
- **Recherche perdue au retour** (lieux, structures, événements, factures) : la recherche texte et la page de pagination n'étaient jamais mémorisées (par choix, comme pour tout filtre éphémère), donc perdues en cliquant sur une fiche puis « Retour » — contrairement aux autres filtres (type, ville, statut…), repris automatiquement via la session. Le lien vers chaque fiche transporte désormais la recherche et la page actives (nouvelle fonction `suffixe_retour_liste()`), restituées par le lien de retour contextuel.

## [1.15.1] — 2026-07-30

### Ajouté
- **Sélecteur unifié sur la page Exporter** : un menu déroulant « Type de données à exporter » (même esprit que celui déjà présent sur la page Importer) remplace l'empilement de cartes — une seule carte, le contenu du type choisi s'affiche en dessous, le champ Année mutualisé à droite du sélecteur de type. Nouvel export « Événements — CSV (SUISA + organisateur) », qui réutilise l'export déjà disponible depuis la liste des événements, toujours sans filtre (hormis l'année).

## [1.15.0] — 2026-07-30

### Ajouté
- **Rattacher les événements à un lieu** (Paramètres → Données → Incohérences) : nouvel outil de rattrapage qui rapproche chaque événement sans lieu rattaché avec un lieu existant (même ville/département/canton/pays, nom normalisé), propose de créer une structure+lieu quand rien ne correspond (une seule paire par salle même si plusieurs événements la partagent), et n'applique jamais une correspondance ambiguë (plusieurs lieux candidats) — ces cas restent listés avec un lien direct vers la fiche événement à traiter à la main.
- **Cases à cocher sur tout l'onglet Incohérences** : les 5 outils (doublons, dates CSV, grandes régions, rattachement lieu, création structure+lieu) n'appliquent désormais le changement qu'aux lignes cochées, plus jamais à tout ce qui a été détecté par défaut.
- **Regroupement « Données »** : les onglets Importer/Exporter/Incohérences (ex-« Dev ») sont désormais réunis sous un seul onglet Paramètres → Données, avec ces 3 sections en sous-onglets.

## [1.14.0] — 2026-07-29

### Corrigé
- **Géolocalisation des homonymes** (vue carte lieux/structures/événements) : le cache de géocodage n'était indexé que par (ville, pays), donc deux villes de même nom dans des départements différents (ex. plusieurs « Bonneville » en France) partageaient la même entrée — la première interrogée l'emportait pour toutes, plaçant certains lieux au mauvais endroit sur la carte. Le département/canton fait désormais partie de la requête envoyée à Nominatim et de la clé de cache. Vérifié en conditions réelles : sans département, « Bonneville, France » renvoie un hameau de la Somme ; avec le département (« Bonneville, Haute-Savoie, France »), la bonne ville est renvoyée.
- **Conséquence attendue** : le format de clé change, donc le cache existant est vidé par la migration (aucune perte de données sur les lieux/structures/événements eux-mêmes, uniquement le cache de coordonnées) — les cartes redemanderont un géocodage au fil des visites.

## [1.13.2] — 2026-07-29

### Ajouté
- **Liens de copie JSON/iCal sur la page Spectacles** : mêmes boutons de copie (déjà présents sur chaque spectacle) désormais aussi en en-tête de page, pour l'export/synchronisation de la liste complète des événements (tous spectacles confondus).

### Modifié
- **Bandeau de la vue carte** (lieux/structures/événements) : opacité du fond réduite (`.85` → `.50`) pour laisser plus voir la carte sous le bandeau.

## [1.13.1] — 2026-07-29

### Corrigé
- **Recherche inopérante en vue carte** (lieux, structures, événements) : le champ de recherche était câblé sur `lassoListeClient()` (filtrage JS d'un tableau) dès que `modeClient` était vrai — toujours le cas en vue carte, qui ne contient pourtant aucun tableau à filtrer, donc `lassoListeClient()` ne faisait rien silencieusement. La vue carte utilise désormais toujours `lassoRechercheServeur()` (aller-retour serveur, déjà branché sur `recherche_sql()` côté carte pour les 3 entités), quelle que soit la taille du jeu de données.

## [1.13.0] — 2026-07-29

### Ajouté
- **Position/zoom de la carte mémorisés** (lieux, structures, événements) : en cliquant un marqueur puis en revenant en arrière depuis la fiche, la carte retrouve désormais la même position et le même niveau de zoom, au lieu de se recentrer sur l'ensemble des points à chaque fois. Mémorisé en `sessionStorage` (par page, pas au-delà de l'onglet). Logique factorisée dans `lassoInitCarteLieux()` (`assets/app.js`), reprise par les 3 vues carte (aucune duplication).

## [1.12.3] — 2026-07-29

### Corrigé
- **Notification « Filtre : ... non localisée(s) »** (lieux/structures) n'avait aucune couleur (classe `flash` seule) alors que toutes les autres notifications de l'app combinent `flash` avec `ok`/`err`/`warn`. Reprend désormais le style `warn` déjà utilisé pour les autres notifications informatives (ex. « Modification annulée »).

## [1.12.2] — 2026-07-29

### Ajouté
- **Aperçu de l'import CSV événements complet** : la table de résultats (simulation et import réel) affiche désormais toutes les colonnes lues (département/canton, pays, festival, spectacle, statut CSV brut, détails, lien) au lieu de seulement date/ville/lieu — plus facile à vérifier avant de confirmer un import.

### Sécurité
- Le lien affiché dans l'aperçu n'est rendu cliquable que s'il passe la même validation `http(s)://` déjà appliquée à l'import réel — sinon affiché en texte brut échappé (« invalide »), pour éviter qu'un CSV malveillant (ex. `javascript:`) ne produise un lien cliquable dans l'aperçu.

## [1.12.1] — 2026-07-29

### Corrigé
- **Filtres lieux/structures/événements pouvaient faire basculer silencieusement de liste à carte (ou l'inverse)** : le formulaire de filtres n'incluait le champ caché `vue` que pour la carte, jamais pour la liste. Comme `filtre_persistant()` retombe sur la dernière valeur mémorisée en session quand le paramètre est absent, changer un filtre en vue liste alors que la session avait mémorisé « carte » (lors d'une visite précédente) faisait basculer vers la carte de façon inattendue. `vue` est désormais toujours explicite dans les deux sens, sur les 3 pages (lieux, structures, événements). Les champs de filtre eux-mêmes étaient déjà identiques entre liste et carte (formulaire et requête SQL partagés) — vérifié, aucun changement nécessaire de ce côté.

## [1.12.0] — 2026-07-29

### Ajouté
- **Structures : lien « Voir la liste » sur le bandeau « villes non localisées »** de la vue carte (`?p=structures&vue=carte`), même comportement que celui déjà en place pour les lieux — mène à `?p=structures` filtré sur `non_localises=1`, avec un bandeau « Filtre : … » et un lien « Quitter ce filtre » sur la vue liste. Filtre `non_localises` ajouté à `structures_filtres()` (absent jusqu'ici, contrairement à `lieux_filtres()`).
- Le bandeau + formulaire de géocodage par lots de la vue carte (lieux ET structures) est désormais factorisé dans `carte_banner_geocodage_html()` (`lib/helpers.php`), la bannière « Filtre : non localisés » de la vue liste dans `filtre_non_localises_flash_html()`, et le fragment SQL du filtre dans `geocodage_non_localises_where()` (`lib/geocodage.php`) — plus aucune duplication entre les deux entités.

### Corrigé
- **Lien « Quitter ce filtre »** (lieux et structures) contenait un paramètre `p=` dupliqué dans l'URL (`?p=lieux&p=lieux&...`) — sans conséquence fonctionnelle (PHP ne retient que la dernière valeur), mais corrigé au passage.

## [1.11.1] — 2026-07-29

### Ajouté
- **Import CSV événements : séparateur virgule ou point-virgule détecté automatiquement** (comme l'import structures existant) — utile pour les exports Excel francophones, qui utilisent souvent le point-virgule. Détection factorisée dans `csv_detecter_delimiteur()` (`lib/helpers.php`), reprise depuis `lib/booking.php` (ex-`structures_detecter_delimiteur()`) plutôt que dupliquée.

## [1.11.0] — 2026-07-29

### Modifié
- **Renommage complet : « region » (canton/département) devient `departement_canton`** — colonnes `evenements`/`structures`/`lieux` (migration_56, `ALTER TABLE ... RENAME COLUMN`, sûr ici : aucune FK ne référence la colonne, pas de vue/trigger), code PHP, champs de formulaire, filtres (URL et session mémorisée), en-tête CSV de l'import/export événements, mapping de colonnes de l'import structures, logs d'historique. Corrige la confusion avec `grande_region` (Romandie, Normandie…) signalée par un utilisateur et confirmée par 122 événements anciens mal renseignés (voir 1.10.3). **Changement de contrat sur l'export public JSON/iCal des événements** : la clé `region` devient `departement_canton` — à adapter côté consommateurs externes du flux le cas échéant.
- En passant : un bug de variable masquée dans `views/mailing_campagne.php` faisait que le filtre « Département / canton » du mailing affichait en réalité la liste des grandes régions du dernier pays listé, jamais la vraie liste de départements/cantons — corrigé (renommage de la variable de boucle en conflit).

## [1.10.3] — 2026-07-29

### Corrigé
- **Exemple d'import événements introuvable en prod** : `.gitignore` excluait tout fichier `*.csv` (pensé pour les décomptes/exports PII), ce qui emportait aussi `assets/exemples/evenements.csv` — jamais versionné, donc absent après déploiement. Exception ajoutée (`!/assets/exemples/*.csv`) et fichier commité.
- **Exemple et aide d'import événements obsolètes** : ne mentionnaient pas la colonne `festival` (ajoutée avec la grande région) et n'indiquaient pas que `region` doit être un **code** (canton 2 lettres pour la Suisse, numéro de département pour la France) — source probable de confusion « canton vs région » à l'import, la grande région ne pouvant se déduire que d'un code reconnu. Documentation et fichier d'exemple mis à jour en conséquence.

### Vérifié
- La logique de déduction elle-même (`grande_region_deduite()`) fonctionne correctement pour les codes attendus (canton CH, département FR) — aucune régression trouvée côté import pour les événements récents (2026). Repéré en passant : 122 événements anciens (2016-2017, antérieurs à la fonctionnalité grande région) ont un canton/département de qualité douteuse (nom de grande région stocké dans `region` au lieu d'un code) — donnée historique, non touchée (voir règle « historique figé », CLAUDE.md).

## [1.10.2] — 2026-07-29

### Corrigé
- **Survol de l'étoile de marquage rapide** : un fond bleu apparaissait au survol malgré `background: none` sur l'état de base — une règle générique `button:hover` (boutons de l'appli) s'appliquait toujours pour cette seule propriété (le CSS se résout propriété par propriété, la spécificité plus élevée de `.flag-toggle:hover` sur les autres propriétés ne suffisait pas). `background: none` ajouté explicitement à `.flag-toggle:hover`.

## [1.10.1] — 2026-07-29

### Modifié
- **Marquage rapide (flag)** : le cœur est temporairement désactivé (cycle limité à aucun/étoile — le code reste en place, en commentaire, pour une réactivation ultérieure). L'étoile non marquée est plus discrète (gris clair) ; au survol, elle s'affiche en contour (sans fond) dans la couleur de mise en évidence.
- **Filtres de `?p=lieux`/`?p=structures`** : le panneau « Plus de filtres » revient désormais à la ligne au lieu de déborder de l'écran quand il contient beaucoup de champs ; l'espace réservé sous la ligne de filtres s'ajuste à la hauteur réelle du panneau ouvert (variable selon le nombre de champs et la largeur d'écran).

## [1.10.0] — 2026-07-29

### Ajouté
- **Marquage rapide (flag) sur les lieux et structures** : une étoile grise devant le nom (`?p=lieux`, `?p=structures`, `?p=lieu`, `?p=structure`) se cycle au clic — aucun → étoile (couleur de mise en évidence) → cœur (couleur `--danger`) → aucun — sans recharger la page (AJAX, `route_lieu_flag()`/`route_structure_flag()`). Filtrable (« Plus de filtres » → Flag : tous/non marqués/étoile/cœur) et disponible dans la modification groupée des deux listes (avec annulation, comme les autres actions en masse).

## [1.9.0] — 2026-07-29

### Ajouté
- **Lieux non localisables sur la carte** : la bannière « N lieu(x) dont la ville n'est pas encore localisée » (`?p=lieux&vue=carte`) porte désormais un lien « Voir la liste » vers `?p=lieux` filtré sur ces fiches précises (typo, lieu-dit introuvable pour Nominatim…), pour les corriger à la main plutôt que de recliquer indéfiniment sur « Géocoder ».
- **Structures : filtres avancés sur le(s) lieu(x) lié(s)** — type, jauge min/max, mois d'événement/de programmation. Une structure matche si au moins un de ses lieux liés satisfait la combinaison demandée.

### Corrigé
- **Filtres de `?p=lieux` et `?p=structures` non mémorisés** entre deux visites — contrairement aux événements, ils n'utilisaient pas `filtre_persistant()` : un lien sans query string (sidebar, retour contextuel) réinitialisait tout. Tous les filtres structurés sont désormais mémorisés en session, comme pour les événements (la recherche texte reste volontairement non mémorisée).
- **Lien de retour depuis la liste des lieux** : cliquer un organisateur dans `?p=lieux` renvoyait vers la fiche du lieu de la ligne plutôt que vers la liste — `lien_retour_contextuel()` gagne des cibles génériques `lieux`/`structures` (comme `dashboard`/`compta_ecritures`), corrigées à la source dans `url_avec_retour()`.

## [1.8.0] — 2026-07-29

### Ajouté
- **Vue carte pour Structures et Événements** (`?p=structures`, `?p=evenements_liste`), même principe que la carte des lieux (1.5.12) : bascule Liste/Carte (icônes à côté du titre), mêmes filtres actifs, un marqueur par ville géolocalisée (popup listant les fiches), bouton « Géocoder » par lots pour les villes manquantes.
  - `carte_points_grouper()` (`lib/geocodage.php`) factorise le regroupement par ville géolocalisée, partagé par les 3 modules.
  - `evenements.pays` (code ISO2) converti en nom avant la clé de cache, cohérent avec structures/lieux qui stockent le nom.
  - `geocodage_villes_manquantes()`/`geocodage_traiter_lot()` généralisés (table/colonnes ou callable en paramètre) pour servir les 3 modules sans dupliquer la logique de lot.

## [1.7.2] — 2026-07-29

### Corrigé
- **Grande région du canton de Genève (GE)** : déduite à tort comme « Genève »
  (catégorie distincte) au lieu de « Romandie » — confirmé par les données
  déjà en base, où l'écrasante majorité des fiches en canton GE utilisaient
  déjà « Romandie » (1 seule fiche sur 178 structures avait « Genève »).
  Cette erreur avait gonflé le rapport du script Dev (Paramètres → Dev) de
  ~220 « écarts » qui n'en étaient pas — non appliqués, aucune donnée
  touchée.

## [1.7.1] — 2026-07-29

### Ajouté
- **Mini-carte de localisation** sur les fiches lieu, structure et événement
  (`?p=lieu`, `?p=structure`, `?p=evenement`) : un marqueur sur la ville déjà
  géolocalisée (même cache `lieux_geocodage` que la vue carte des lieux), ou
  un bouton « Géocoder cette ville » si elle n'y est pas encore.

### Corrigé
- **Tuiles de la carte toujours invisibles malgré le fix CSP de la 1.7.0** :
  l'en-tête `Referrer-Policy: same-origin` supprimait le Referer sur toute
  requête cross-origin, or la politique d'usage de Nominatim/OpenStreetMap
  l'exige pour identifier le site appelant. Remplacé par
  `strict-origin-when-cross-origin` (n'envoie que l'origine en cross-origin,
  jamais le chemin/la requête — toujours HTTPS→HTTPS uniquement).

## [1.7.0] — 2026-07-29

### Ajouté
- **Grande région déduite du département/canton** (structures, lieux,
  événements) : le champ « Région » n'a plus besoin d'être saisi à la main
  pour la France (référentiel officiel des 101 départements, déjà en base
  mais jusqu'ici inutilisé) et la Suisse (26 cantons) — déduite et imposée à
  l'enregistrement (formulaire, import), select grisé côté formulaire pour le
  signaler. Cantons bilingues (Fribourg, Valais, Berne) exclus de
  l'automatisme (la langue dépend de la commune, pas du canton) : un défaut
  est suggéré mais reste librement modifiable, jamais imposé.
  - **Événements** gagnent la grande région (nouvelle colonne), pour la même
    cohérence que structures/lieux — `evenements.pays` reste en code ISO2
    (pas de migration de format), la logique de déduction accepte les deux
    représentations.
  - **Import événements** : ajoute la colonne `festival` (existait en base,
    jamais reprise par l'import) et déduit la grande région comme les autres
    points d'entrée.
  - **Script Dev** (Paramètres → Dev) de rattrapage des fiches existantes :
    dry-run listant les écarts avec la valeur actuellement enregistrée
    (utile aussi pour repérer des incohérences de longue date, ex. régions
    françaises pré-2016 jamais migrées), sauvegarde automatique avant
    d'appliquer.

### Corrigé
- **Tuiles de la carte des lieux invisibles** (fond gris, en local comme en
  production) : l'en-tête de sécurité `Content-Security-Policy` bloquait
  toute image externe (`img-src 'self' data:`, sans exception) — les tuiles
  OpenStreetMap n'ont donc jamais pu se charger depuis la mise en place de la
  vue carte (1.5.12). `tile.openstreetmap.org` est désormais explicitement
  autorisé.

## [1.6.0] — 2026-07-29

### Modifié
- **Vue carte des lieux**, finitions suite à la 1.5.12 :
  - Bascule Liste/Carte remplacée par deux icônes (`seg-picker`, déjà utilisé
    pour les droits par module/type de structure) directement à côté du
    titre, au lieu d'onglets texte sous l'en-tête.
  - La carte occupe désormais tout l'espace disponible à droite de la
    sidebar (plein écran, sans marge) ; le bandeau d'en-tête (titre, bouton,
    filtres) flotte par-dessus avec un fond semi-transparent, le bouton
    « Géocoder » en overlay flottant plutôt que de pousser le contenu.
  - La dernière vue consultée (liste ou carte) est mémorisée en session et
    reproposée par défaut à la prochaine visite (`filtre_persistant()`, déjà
    utilisé par la taille de pagination).

## [1.5.12] — 2026-07-29

### Ajouté
- **Vue carte des lieux** (`?p=lieux`, onglets Liste/Carte, mêmes filtres) :
  affiche les salles/festivals sur une carte (Leaflet + fonds OpenStreetMap,
  bundlés localement, pas de CDN). Un marqueur par ville géolocalisée, popup
  listant les lieux de la ville avec lien vers leur fiche.
  - Géocodage automatique ville+pays via Nominatim (OSM), mis en cache en
    base (table `lieux_geocodage`, jamais réinterrogé) — jamais par lieu
    individuel, une seule fois par ville.
  - Bouton « Géocoder » qui traite les villes manquantes par lots (politique
    Nominatim : 1 requête/seconde), avec reprise automatique tant qu'il en
    reste, interruptible à tout moment en quittant la page.

## [1.5.11] — 2026-07-29

### Ajouté
- **Onglet Paramètres → Dev** (réservé aux administrateurs) : lance depuis le
  web les scripts de maintenance ponctuels, jusqu'ici CLI uniquement.
  - Doublons exacts : détection immédiate (structures/lieux/contacts/tous),
    puis fusion en un clic avec sauvegarde automatique de la base avant écriture.
  - Mise à jour des dates depuis un CSV : dépôt du fichier, simulation
    (rapport détaillé des écritures prévues), puis enregistrement avec
    sauvegarde automatique. La logique commune aux deux points d'entrée
    (web et CLI, `scripts/doublons.php` / `scripts/maj_dates_import.php`)
    vit désormais dans `lib/dev.php`.

## [1.5.11] — 2026-07-30

### Modifié
- **Exporter → sauvegarde complète** : description mise à jour. Elle ne citait
  que les salaires et la comptabilité alors que le fichier contient bien
  l'intégralité de la base (facturation, événements, booking, paramètres,
  comptes…). Elle précise désormais ce qui n'y figure pas : les logos déposés
  dans `uploads/` et la configuration du serveur.

## [1.5.10] — 2026-07-25

### Corrigé
- **Sous-catégories homonymes** : un même nom de sous-catégorie peut exister
  sous plusieurs catégories (« Lieu de création » sous Organisateur et sous
  Autres). Le décompte affiché dans les paramètres cumulait les deux (7 au lieu
  de 1), et surtout le renommage comme la réaffectation à la suppression
  touchaient les fiches de l'autre catégorie. Ces trois opérations sont
  désormais limitées à la catégorie parente concernée.

## [1.5.9] — 2026-07-25

### Ajouté
- **Script `scripts/doublons.php`** : détecte et fusionne les doublons exacts
  de structures (nom + localité), de lieux (nom + ville + type) et de contacts
  (même structure + e-mail, ou identité + téléphone). La fiche la plus ancienne
  est conservée et récupère les rattachements (contacts, étiquettes, lieux,
  événements, historique, factures, mailings) ainsi que les champs qui lui
  manquaient. Simulation par défaut, `--detail` pour lister les groupes,
  `--appliquer` pour fusionner (avec sauvegarde automatique), `--db=` pour
  essayer sur une copie, `--type=` pour se limiter à une entité.

## [1.5.8] — 2026-07-25

### Ajouté
- **Modification groupée** des structures : « Ajouter une étiquette » et
  « Retirer une étiquette ». L'ajout accepte une étiquette existante
  (suggestions) ou un nouveau nom, créé à la volée. Le résultat annonce le
  nombre de fiches réellement modifiées, et chaque fiche en garde une trace
  dans son historique.

## [1.5.7] — 2026-07-25

### Ajouté
- **Paramètres → Catégories → Étiquettes** : nouvelle page pour ajouter,
  renommer et supprimer les étiquettes de structures, avec le nombre de fiches
  qui portent chacune. Supprimer une étiquette la retire des structures
  concernées (les fiches ne sont pas touchées) ; les doublons sont refusés.

## [1.5.6] — 2026-07-25

### Ajouté
- **Filtre « Statut »** sur les listes Structures et Lieux (Actifs / Inactifs /
  Tous), avec **« Actifs » sélectionné par défaut** : les fiches désactivées
  n'encombrent plus le travail courant, un choix suffit pour les retrouver.

## [1.5.5] — 2026-07-25

### Ajouté
- **Script `scripts/maj_dates_import.php`** : met à jour depuis un CSV
  UNIQUEMENT les dates (mise à jour, dernier contact, dernier concert) sans
  toucher au reste des fiches — utile quand un ré-import complet écraserait des
  saisies manuelles. Simulation par défaut, `--appliquer` pour écrire (avec
  sauvegarde automatique), `--db=` pour essayer sur une copie. Les entrées
  d'historique correspondantes sont créées, datées du jour concerné.

## [1.5.4] — 2026-07-24

### Corrigé
- **Import — dates** : les dates exportées par Excel/LibreOffice en numéro de
  série brut (ex. `44886`) ainsi que les formats `JJ.MM.AA`, `JJ-MM-AAAA` et
  ISO sont désormais reconnus (seul `JJ/MM/AAAA` l'était). Les « dernier
  contact » et « dernier concert » importés apparaissent donc bien dans
  l'historique, à leur date réelle.
- **Info-bulles (ⓘ)** : dans un libellé de formulaire, l'icône reste sur la même
  ligne que le texte, juste après lui.

### Ajouté
- **Structures** : colonne « Tags » (étiquettes) dans la liste.

## [1.5.3] — 2026-07-24

### Corrigé
- **Info-bulles (ⓘ)** : une info-bulle placée directement dans un libellé de
  formulaire ne repart plus à la ligne — elle est ancrée en haut à droite du
  champ (correctif CSS général, plus besoin de le régler au cas par cas).

### Ajouté
- **Import → historique** : les dates importées de « dernier contact »
  (structures) et de « dernier concert / diffusion » (lieux) génèrent une entrée
  d'historique datée du jour concerné.

## [1.5.2] — 2026-07-24

### Modifié
- « Salles & festivals » renommé en **« Lieux »** (menu, titres, colonnes).
- Supprimer un lieu rattaché à une ou plusieurs structures est désormais
  possible : les liens sont retirés (et journalisés côté structure) avant la
  suppression, au lieu d'être bloqués.

## [1.5.1] — 2026-07-24

### Corrigé
- **Historique** : les changements de statut (actif/inactif, désinscription),
  l'ajout/la modification/la suppression d'un contact, les étiquettes et les
  liaisons organisateur↔lieu sont désormais journalisés (ils manquaient).
- **Historique** : les lieux tiennent aussi leur journal (renommage, statut,
  organisateur, dernier concert).

### Modifié
- **Historique** : affichage fusionné — la fiche d'une organisation montre aussi
  l'historique de ses lieux, et la fiche d'un lieu celui de son organisateur,
  chaque entrée « rapportée » étant étiquetée de sa source.

## [1.5.0] — 2026-07-24

### Ajouté
- **Régions** : les grandes régions (Normandie, Romandie, Acadie…) deviennent
  une taxonomie imbriquée sous les pays (Paramètres → Pays), au lieu d'un champ
  texte libre. Listes déroulantes dépendantes du pays dans les fiches, filtres
  groupés par pays, réaffectation à la suppression.
- **Lien Événement ↔ Lieu** : un événement peut être rattaché à un lieu de la
  base ; les fiches Lieu et Structure listent leurs événements (« Historique »),
  et les listes ?p=lieux / ?p=structures affichent une colonne « Événements ».
- **Historique typé des fiches** : chaque structure et chaque lieu tient un
  journal (table `historique`) distinguant modifications (avec le diff des
  champs), notes, contacts/mailings et derniers concerts.
- **Lieux** : actif/inactif (bloc « Statut » de la sidebar) et site web.
- **Import** : colonne « Type de lieu » mappable — une venue (ex. salle de
  location) dans une catégorie non-organisateur crée désormais un lieu du bon
  type ; recherche des lieux par type ; sauvegarde automatique de la base avant
  chaque import.

### Modifié
- **Import — fusion champ par champ** : une structure déjà présente n'est plus
  écrasée en bloc. Les champs vides sont complétés, et seuls les champs remplis
  des deux côtés avec des valeurs différentes demandent un choix (valeur
  actuelle vs importée), champ par champ.

### Corrigé
- **Import — correspondance par la ville** : deux structures homonymes de villes
  différentes ne sont plus fusionnées à tort (l'e-mail reste prioritaire).
- **Import** : les médias et l'entourage ne créent plus de lieu.
- **Paramètres** : collision de variable `$groupes` entre l'écran d'import et la
  barre d'onglets, qui plantait la revue des regroupements.

## [1.4.0] — 2026-07-24

### Ajouté
- Module **Booking** (CRM des contacts de tournée) : gestion des structures
  (salles, festivals, médias, associations…), contacts, notes, étiquettes et
  salles/festivals liés — réutilise les structures de la Facturation sans en
  dépendre.
- **Salles & festivals** : type de lieu configurable (taxonomie propre),
  région / grande région / département-canton, périodes d'événement et de
  programmation, jauge, date de dernier concert, changement d'organisateur.
- **Catégories & sous-catégories** de structures imbriquées et configurables,
  avec réaffectation des entrées lors de la suppression d'une catégorie ;
  synchronisation de la taxonomie depuis les structures existantes.
- **Import CSV** d'un carnet d'adresses : correspondance des colonnes
  mémorisée d'un import à l'autre, détection d'organisateur, regroupements,
  résolution des conflits, périodes saisies en mois (numéros ou noms FR/EN).
- Page **Importer** unifiée : un seul formulaire « type de données → fichier →
  Simuler / Importer », au lieu d'une section par type.

### Modifié
- Les « Débiteurs » deviennent des **Structures**, partagées entre la
  Facturation et le Booking.
- **Paramètres** réorganisés en navigation à deux niveaux, avec un onglet
  **Application** (Mises à jour, Apparence, Modules, Utilisateurs, Diagnostic)
  et des catégories regroupées (Pays, Structures, Lieux).

### Corrigé
- Import : une catégorie contenant en fait une sous-catégorie (ou un accent)
  était versée à tort dans « Organisateur ».
- Import : la mise à jour de masse était ignorée au-delà de ~1000 lignes
  (limite PHP `max_input_vars`) — les décisions suivent désormais un défaut
  global, seules les exceptions sont transmises.
- Import : l'étape de revue des regroupements plantait (`Undefined array key
  "lieux"`) à cause d'une collision de variable `$groupes` entre la vue et la
  barre d'onglets des Paramètres — variables du partiel `_param_tabs` préfixées.

## [1.3.1] — 2026-07-14

### Ajouté
- Événements — nouveaux statuts SUISA « À venir » (date pas encore passée)
  et « Abandonné ».
- Événements — carte « Organisateur » : lien vers un débiteur existant ou
  création rapide depuis la fiche événement.
- Débiteurs — champs téléphone et personne de contact.
- Événements — icônes de visibilité (earth / earth-lock / globe-off) dans
  la liste, à la place des badges texte.
- Événements — case « Production externe » (détache les prestations liées
  sur les fiches de salaire), icône dédiée dans la liste, et action groupée
  pour l'activer/désactiver sur plusieurs événements à la fois.
- Événements — bouton d'export SUISA (CSV), respectant les filtres actifs.
- Pagination et recherche 100% en JavaScript (sans aller-retour serveur)
  pour les listes de moins de 100 éléments (Employés, Débiteurs, Écritures,
  Factures, Événements) — au-delà, le comportement serveur existant est
  inchangé.
- Couleur de mise en évidence paramétrable (Paramètres > Employeur, bleu
  par défaut), indépendante de la couleur principale — remplace celle-ci
  sur les boutons principaux, les sommes de salaire brut, les liens et les
  tags.

### Corrigé
- Recherche instantanée : passée côté serveur pour porter sur toute la
  liste, pas seulement la page déjà chargée.
- Texte invisible des éléments nichés dans un `<h1>` (badge inactif, code
  d'axe).
- Flèches de pagination invisibles (icônes chevron-left/right manquantes).
- Tags SUISA « à faire » (jaune) et « manquant » (orange), pour mieux les
  distinguer visuellement des autres statuts.
- Filtres : le champ de recherche (sans label visible) n'était pas aligné
  avec les `<select>` voisins (qui ont un label) ; hauteurs harmonisées.
  Le déclencheur « Plus de filtres » a maintenant l'apparence d'un bouton.

### Modifié
- Labels de formulaire : taille et interligne distincts entre `.form`
  (plus lisible) et `.filters` (compact), auparavant partagés.
- Recherche : placeholder générique « Rechercher... », sans compteur, sur
  toutes les listes.

## [1.3.0] — 2026-07-13

### Ajouté
- Pagination sur les listes potentiellement longues (fiches, employés,
  écritures, factures, débiteurs, événements) : 25/50/100/200 lignes par
  page (100 par défaut), taille mémorisée par page, navigation
  précédent/suivant préservant les filtres actifs.
- Recherche instantanée (insensible casse/accents) sur Employés, Analyse
  par axe, Débiteurs et Spectacles — même mécanisme que sur les listes qui
  l'avaient déjà (Écritures, Factures, Événements).
- Filtre « année » par défaut sur « Toutes les années » (Salaires,
  Écritures, Factures, Événements), plutôt que l'année courante.

### Corrigé
- Événements — statut SUISA « À faire » : excluait mal un événement dont le
  décompte avait été reçu sans date d'envoi enregistrée (saisie manuelle
  incomplète), qui apparaissait alors dans les deux filtres à la fois.
- Événements — statut SUISA « Envoyé » : n'incluait pas les événements
  « Manquant » (décompte en retard), alors qu'un décompte en retard reste
  avant tout un événement envoyé.
- Événements — liste : le badge SUISA affiche désormais la date du
  décompte plutôt que le texte générique « Décompte reçu ».
- Badge employé inactif : texte invisible sur fond clair.
- Tableaux sans défilement horizontal sur petit écran (plusieurs pages de
  comptabilité, facturation et salaires horaires).
- Lien de retour contextuel du formulaire de fiche de salaire : perdu en
  cas d'erreur de validation réaffichant la page.
- `alt=""` des logos employeur en aperçu (paramètres) : manquait le nom de
  l'employeur.
- Largeur de colonne `.col-petit` sur les en-têtes de tableau manquante
  dans la page « Cotisations ».

### Modifié
- Accessibilité : `aria-label` ajouté aux champs d'édition en ligne et aux
  boutons icône-seule restants.
- Confirmations de suppression/annulation (`confirm()`) harmonisées sur
  tous les formulaires concernés.
- Factorisation : validation d'upload centralisée dans un helper commun
  (`lire_fichier_importe()`), génération des badges de statut centralisée
  (`badge()`), réutilisées par les modules paie/comptabilité/facturation/
  événements.
- Nettoyage de règles CSS mortes ; généralisation de `.search-label` et du
  style des champs de recherche pour fonctionner hors du conteneur
  `.filters`.

## [1.2.5] — 2026-07-12

### Corrigé
- Export public JSON/iCal filtré par `spectacle_id` : un spectacle-groupe
  (artiste) n'étant jamais assigné directement à un événement, l'URL
  d'export d'un artiste était toujours vide. Inclut désormais les
  événements de ses feuilles (sous-spectacles).

### Modifié
- Page Spectacles : suppression de la card autour du tableau.

## [1.2.4] — 2026-07-12

### Ajouté
- Salaires horaires : renommage inline (crayon).
- Import de compte bancaire : IBAN inconnu → demande le nom du compte plutôt
  que de bloquer l'import.
- Import d'écritures : étape « Simuler » (dry-run) affichant un aperçu avant
  import définitif.
- Navigation : lien de retour contextuel (revient à la page d'origine, pas
  systématiquement à la liste).
- Fiche de salaire : coûts estimés recalculés en direct pendant la saisie.
- Modification groupée : annulation de la dernière action (bulk undo).
- Spectacles : hiérarchie artiste › spectacle, tri par artiste.
- Comptabilité : export et import CAMT.053 (relevé bancaire ISO 20022).

### Corrigé
- Import CAMT.053 : `registerXPathNamespace()` ne se propageant pas aux
  nœuds enfants retournés par `xpath()`, le préfixe devait être ré-enregistré
  sur chaque nœud avant une requête XPath relative.
- Import CAMT.053 : le solde de continuation (code `PRCD`) n'était pas
  reconnu comme solde d'ouverture sur un relevé qui n'est pas le premier.
- Plusieurs corrections identifiées lors d'une revue de code du diff depuis
  1.2.3 (dates, formats, cas limites) ainsi qu'un nettoyage de code mort.
- Modification groupée « Modifier l'axe » (Écritures) : n'affichait aucun
  message de confirmation ni possibilité d'annuler, contrairement aux autres
  actions groupées — annulation désormais prise en charge pour ce cas aussi.
- Ctrl+Z/Cmd+Z (annulation d'une modification groupée) cessait de fonctionner
  dès la disparition du bandeau de confirmation (10 s), alors que l'annulation
  reste possible côté serveur pendant 5 minutes.
- Lien de retour contextuel manquant sur deux parcours croisés : facture →
  débiteur et fiche de salaire → employé (revenaient toujours à la liste
  générique plutôt qu'à la page d'origine).

### Modifié
- Nettoyage interne : `dom_el()` (helpers.php) factorise la création
  d'éléments DOM namespacés, remplaçant les closures dupliquées des
  générateurs XML eLohnausweis et camt.053. `date_valide()` unifié entre
  `evenements.php` et `compta.php`. Motif JS d'affichage/masquage des lignes
  d'ajout (`data-show`/`data-hide`) factorisé dans `assets/app.js` (compte
  comptable, spectacles, salaires horaires), avec délégation d'événements
  sur `document` (le script étant chargé dans `<head>`, avant les boutons
  concernés).
- Message « Modification annulée » (après un Ctrl+Z) affiché dans un bandeau
  orange, distinct du bandeau vert de confirmation initiale.

## [1.2.3] — 2026-07-11

### Corrigé
- Comptabilité analytique par axe : le tableau des écritures ne défilait pas
  horizontalement sur petit écran.

### Modifié
- Facturation : colonne **Statut** renommée **Paiement**, le tag « Payée »
  affiche désormais la date de paiement plutôt qu'un texte fixe.
- Tableau de bord : graphique Évolution financière agrandi de 25%
  supplémentaires ; dates du widget « Prochains événements » plus petites en
  mode mobile.
- Nettoyage interne : nouveau `assets/app.js` (chargé une fois depuis
  `layout.php`) — `lassoNorm()` remplace 8 définitions dupliquées de la
  recherche insensible aux accents/casse ; `lassoInitCatSearch()` unifie 4
  des 5 widgets de dropdown catégorie/axe cherchable. Helper
  `valeur_autorisee()` centralisant la validation whitelist du dispatcher de
  modification groupée des événements (6 occurrences remplacées).

## [1.2.2] — 2026-07-10

### Modifié
- Tableau de bord : « Prochains événements » affiché en premier.
- Menu mobile : le tiroir s'ouvre depuis la **droite** (au même endroit que le
  bouton burger, la croix de fermeture reprend exactement sa position) ; le
  logo n'est plus répété en haut du tiroir (déjà visible dans la barre du haut).
- Dégradé de la page de connexion : la teinte centrale du dégradé venait d'une
  couleur fixe non dérivée de la marque, remplacée par une couleur calculée
  (cohérente avec n'importe quelle couleur principale choisie).
- Boutons d'en-tête (Comptes bancaires, Lettrage automatique, Analyse,
  Événements, Fiches, Employés…) : libellé masqué en mobile, icône seule,
  alignement harmonisé avec le standard `page-head`.
- Image de fond renommée `test.jpg` → `fond.jpg`.

## [1.2.1] — 2026-07-10

### Ajouté
- Modification groupée (bulk change) unifiée sur les listes Écritures et Événements :
  un seul sélecteur d'action (au lieu de plusieurs formulaires séparés) ; nouvelles
  actions Événements — suppression, région, pays, SUISA (applicable, envoi, décompte).
- Liste des événements : filtre « sans spectacle », colonne **Salariés** (nombre de
  salariés liés).
- Liste des fiches de salaire : colonnes **Charges sociales**, **Impôt à la source**,
  **Charges patronales** (même apparence que la page Cotisations).
- Comptabilité analytique par axe : ligne **Total des charges (salariales + patronales)**
  en fin de tableau des charges sociales prévues.
- Infobulles (icône **i**) remplaçant plusieurs textes d'aide statiques (fiche de
  salaire, employé, Cotisations, employeur, salaires horaires, e-mails, facture,
  spectacle, taux).
- Liste des fiches de salaire : ligne de totaux en fin de tableau.
- Liste des événements : filtres **Pays** et **Salariés** (oui/non), champ de
  recherche instantané (ville, salle, festival, spectacle) — les séparateurs de
  mois sans résultat se masquent automatiquement pendant la recherche.

### Modifié
- Dégradé du menu latéral et de la page de connexion plus vibrant.
- Tableau de bord : les widgets s'empilent en pleine largeur dès que la fenêtre ne
  permet plus deux colonnes confortables, pas seulement en mode mobile strict.
- Écritures : couleur de survol des lignes alignée sur celle utilisée ailleurs dans
  l'application (dérivée de la couleur de marque, plus une couleur fixe).
- Fiche de salaire : ligne de prestation resserrée (unité/quantité/taux/axe plus
  étroits, quantité doublée et fixe) ; select d'événement lié toujours visible pour
  permettre la liaison directement depuis la fiche, plus seulement son édition.
- Page « Résumé » renommée en **Cotisations**.
- Badge de paiement : n'affiche plus que la date (« Payé le » retiré, texte redondant
  avec le tag vert).
- Nettoyage interne (CSS/PHP) : suppression de règles CSS orphelines et de
  doublons (couleurs de colonnes, focus, media queries), réutilisation des
  helpers partagés (`options_axes()`, `preselectionner_option()`, `mois_nom()`)
  à la place de code dupliqué localement.

## [1.2.0] — 2026-07-09

### Ajouté
- **Nouveau module Événements** : dates, statut (option/confirmé/annulé), audience,
  région/pays, suivi SUISA (applicabilité, envoi, décompte), export public, import
  CSV, spectacles (photo, notes).
- Liens croisés événement ↔ prestation de fiche de salaire ↔ facture (association,
  détachement, affichage croisé dans les trois sens).
- Tableau de bord : graphique SVG « Évolution financière » (recettes, dépenses,
  résultat, patrimoine) et deux colonnes de widgets indépendantes.
- Page Résumé : filtres (regroupement / année / employé) alignés horizontalement.

### Modifié
- Facturation : indépendance vis-à-vis du module Comptabilité (activable seul) ;
  événement lié affiché en sidebar de la facture.
- Fiches de salaire : séparateurs de mois/année dans la liste, option « Toutes les
  années », boutons d'en-tête regroupés.
- Style des champs de formulaire harmonisé sur l'ensemble du site.

### Corrigé
- Requêtes N+1 sur le tableau de bord comptable et sur la fiche événement (regroupées
  en requêtes préparées).
- Garde de module manquante sur la liaison facture ↔ événement.
- Import CSV événements : validation du pays contre la liste autorisée.
- Suppression d'un événement lié à une facture n'empêche plus l'enregistrement de la
  facture (clé étrangère gérée proprement).

## [1.1.0] — 2026-07-02

### Ajouté
- **Module facturation** : débiteurs, factures **QR-facture suisse** (zone de paiement
  normée + code QR, `vendor/` committé), imports JSON/CSV, marquage manuel « payée »
  avec liaison à une écriture bancaire, PDF rapproché de la vue HTML.
- **Architecture modulaire** : modules activables/désactivables indépendamment
  (Fiches de salaire, Comptabilité, Comptabilité analytique, Facturation — dépendances
  gérées, ex. l'analytique nécessite la comptabilité), sans perte de données à la
  désactivation/réactivation.
- **Mise à jour en un clic** depuis Paramètres → Mises à jour : téléchargement de
  l'archive du canal et remplacement des fichiers en PHP pur (pour les hébergements
  sans `exec()`/`git`), avec sauvegarde de la base et journal `data/maj.log`.
- **Diagnostic du serveur** (téléchargement / décompression / écriture) déterminant
  la méthode de mise à jour possible ; détection de version compatible **dépôt privé**
  (jeton `MAJ_TOKEN` optionnel) et détection du recul de version au niveau commit.
- Nouvelle page **Résumé** (résumé complet + charges totales) sur le tableau de bord.

### Modifié
- **En-têtes** des pages Fiches de salaire, Écritures, Factures et Paramètres :
  bandeau sticky pleine largeur sur fond blanc (non sticky en mobile) ; titres,
  boutons et filtres/onglets regroupés dans l'en-tête.
- Paramètres réorganisés : « Unités de temps » fusionnées dans **Salaires horaires** ;
  onglet « Taux des déductions » renommé **Taux** ; titres de section déplacés à
  l'intérieur des cartes.
- Écritures : recherche sur le texte complet (pas seulement le résumé), tableau
  scrollable horizontalement sur petit écran.
- Comptabilité analytique : masque les axes inactifs sur la page principale.
- Icônes de navigation actualisées (Tableau de bord, Débiteurs).

## [1.0.0] — 2026-06-29

Première version numérotée.

### Salaires
- Employés, **fiches de salaire** mensuelles au calcul **figé** (montants et taux
  enregistrés à la création).
- **Taux propres à chaque année** : AVS/AI/APG, AC, A.mat, LAA (réduit/plein selon
  le seuil mensuel), LPP, impôt à la source ; **charges patronales** (coût employeur).
- **Tableau de bord** : totaux par trimestre / semestre / année, salaires à verser,
  retenues et charges.
- **Certificat de salaire** annuel (formulaire 11) + **export XML** eCS CSI.
- **Envoi des fiches par e-mail** (SMTP authentifié, repli sur `mail()`).
- **Import de fiches** depuis un fichier JSON (correspondance par n° AVS, sans
  écrasement des fiches existantes).

### Comptabilité
- **Compta de caisse** : comptes bancaires, **import des relevés PostFinance** (CSV)
  avec dédoublonnage.
- **Lettrage** manuel et **règles automatiques** (avec conditions de montant,
  suggestions) ; marquage **« Ne pas lettrer »**.
- **Plan comptable hiérarchique** ; **comptabilité analytique** par axes (ventilation
  multi-axe).
- **Comptes annuels** : compte de résultat + patrimoine, **comparaison pluriannuelle**
  (« Comparer jusqu'à »), contrôle de continuité du report à nouveau.

### Paramètres & comptes
- Paramètres en onglets ; **gestion des comptes utilisateurs** (création,
  réinitialisation de mot de passe, suppression).
- **Versionnage** (fichier `VERSION`) et **canaux** stable / test (branches git).

### Sécurité
- Mots de passe bcrypt (coût 12), anti-force-brute, sessions expirantes, CSRF sur
  tous les formulaires, HTTPS forcé + en-têtes de sécurité, base de données hors
  racine web.
