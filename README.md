# Lasso

Gestion administrative d'une petite structure suisse de type association :
carnet d'adresses, salaires, comptabilité, facturation, événements, booking et
recherche de fonds.

Application web légère (PHP + SQLite), pensée pour un hébergement mutualisé. Le
nom et les logos de l'employeur affichés proviennent entièrement de la base de
données (Paramètres → Employeur). Un tableau de bord réunit ce qui demande une
action dans chaque module, et une recherche unifiée les traverse tous. Côté
salaires (loi suisse) : employés, fiches mensuelles, certificat de salaire
annuel (formulaire 11 + export XML pour l'application « eCertificat de salaire
CSI »), envoi des fiches par e-mail (SMTP authentifié, repli sur `mail()`).

L'application est découpée en **modules activables** (Paramètres → Modules), avec
des **droits de lecture/écriture par utilisateur et par module** :

| Module | Contenu |
|--------|---------|
| **Carnet d'adresses** | structures (salles, bailleurs, débiteurs, fournisseurs), personnes et employés — l'identité, partagée par tout le reste. Facturation, Événements, Booking et Recherche de fonds en dépendent |
| **Fiches de salaire** | employés, fiches mensuelles, certificats, taux |
| **Comptabilité** | relevés PostFinance (CSV), plan comptable, lettrage, comptes annuels |
| **Comptabilité analytique** | axes et ventilations (dépend de Comptabilité) |
| **Pièces comptables** | factures reçues, tickets de carte photographiés, dépenses à rembourser, quittances émises ; en CHF ou en devise (EUR, USD, CAD, GBP) avec leur équivalent CHF ; rapprochement avec les écritures (pièces et fiches de salaire, depuis le trombone de la liste), archive annuelle (dépend de Comptabilité) |
| **Facturation** | **QR-factures suisses** (PDF), relances (dépend du Carnet d'adresses) |
| **Événements** | dates de concert ou de projet, déclarations SUISA, exports JSON/iCal (dépend du Carnet d'adresses) |
| **Booking** | CRM des structures : contacts, tags, lieux (carte), campagnes, message individuel (dépend du Carnet d'adresses) |
| **Envois groupés** | campagnes de mailing ciblé (dépend de Booking) |
| **Recherche de fonds** | campagnes de demandes de subvention : un dossier par bailleur, délais de dépôt et de bilan, jauge en francs, versement rapproché d'une écriture (dépend du Carnet d'adresses) |

Une **recherche unifiée** traverse ces modules depuis le tableau de bord, en ne
montrant que ce que le compte a le droit de lire.

Sous tous ces modules, **un annuaire de personnes** : un contact de structure,
un employé et un compte de connexion peuvent être la même personne, et le
disent. Une personne peut être rattachée à plusieurs structures avec un rôle
différent dans chacune. Il vit dans le Carnet d'adresses, onglet Personnes :
on y crée une personne et, depuis sa fiche, on la lie à une structure ou l'en
délie.

**Technologie :** PHP 8.3+ et SQLite, sans framework ni étape de compilation.
Quatre dépendances seulement, **toutes embarquées dans le dépôt** (jamais de CDN) :
`sprain/swiss-qr-bill` et `tecnickcom/tcpdf` pour la QR-facture (dossier `vendor/`,
commité), **Leaflet** pour la carte des lieux (`assets/vendor/leaflet/`) et
**Cropper.js** pour le recadrage d'une photo ou d'une icône
(`assets/vendor/cropperjs/`) — plus la police Inter (`assets/fonts/`).

---

## 1. Prérequis

- Un hébergement avec **PHP 8.3 ou plus** et l'extension **PDO SQLite**
  (souvent natifs sur un hébergement mutualisé). Ce plancher est celui des
  dépendances de la QR-facture : il est verrouillé par `config.platform.php`
  dans `composer.json`, pour que `vendor/` reste installable partout.
- Pour le déploiement recommandé : **accès SSH** et **git** sur l'hébergement.
- Pas de MySQL, pas de Node. **Aucune commande Composer n'est nécessaire** :
  `vendor/` est commité dans le dépôt.

---

## 2. Configuration (`lib/config.local.php`)

Toute la configuration spécifique à un environnement passe par un fichier
**`lib/config.local.php`** — **non versionné** (ignoré par git). Il redéfinit les
constantes voulues ; ses valeurs l'emportent sur les défauts de `lib/config.php`.

Copiez le modèle puis adaptez-le :

```bash
cp lib/config.local.php.example lib/config.local.php
```

```php
<?php
define('APP_ENV', 'prod');                                  // 'prod' ou 'dev'
define('APP_DB_PATH', '/home/clients/xxxx/data/database.sqlite'); // HORS racine web
define('FORCE_HTTPS', true);
define('SETUP_SECRET', '<longue valeur aléatoire>');        // protège l'écran d'installation
```

| Constante | Rôle | Défaut |
|-----------|------|--------|
| `APP_ENV` | `prod` : erreurs masquées, e-mails envoyés, HTTPS forcé. `dev` : erreurs affichées, e-mails journalisés. | variable serveur `APP_ENV`, sinon `dev` en ligne de commande et sous `php -S`, sinon **`prod`** |
| `APP_DB_PATH` | Chemin absolu du fichier SQLite. **À placer hors de la racine web.** | `data/database.sqlite` |
| `FORCE_HTTPS` | Redirection 301 vers HTTPS + en-tête HSTS. | `true` en prod |
| `APP_FUSEAU` | Fuseau horaire des heures écrites et affichées par l'application (copies, journal, dernière connexion…). | `Europe/Zurich` |
| `SETUP_SECRET` | L'écran de création du 1ᵉʳ compte exige `?p=installation&key=<secret>`. **En production, son absence bloque l'installation** (réponse 503 explicite) plutôt que de laisser l'écran ouvert. | vide — obligatoire en `prod` |

**Envoi d'e-mails (SMTP)** — beaucoup d'hébergements mutualisés désactivent `mail()`.
Le serveur d'envoi se règle de préférence dans **Paramètres → E-mails** (stocké en
base), ou via `lib/config.local.php` (`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`,
`SMTP_USER`, `SMTP_PASS`). Tant que `SMTP_USER` est vide, l'application retombe sur
`mail()`.

**Mises à jour d'un dépôt privé** — pour que la détection de version fonctionne sans
rendre le dépôt public, définissez un jeton de lecture GitHub : `define('MAJ_TOKEN',
'<token>');` (sinon, rendez le dépôt public).

---

## 3. Premier déploiement sur l'hébergeur (git)

1. **Activer SSH** sur l'hébergement et **HTTPS** (certificat Let's Encrypt gratuit)
   depuis le panneau de gestion de votre hébergeur.
2. **Cloner le dépôt** dans le dossier servi par le domaine (ou un sous-domaine
   dédié, ex. `salaires.mondomaine.ch`) :
   ```bash
   git clone https://github.com/nivivier/Lasso.git .
   ```
3. **Créer `lib/config.local.php`** (voir §2) avec `APP_ENV=prod`, le `APP_DB_PATH`
   hors webroot, `FORCE_HTTPS`, et un `SETUP_SECRET`.
4. **Créer le dossier de données** hors racine web (celui de `APP_DB_PATH`) et le
   rendre **inscriptible** par PHP (`0770`/`0775`).
5. **Transférer les données existantes** ⚠️ : la base `data/database.sqlite` n'est
   **pas** dans le dépôt (données employés exclues du versionnement). Copiez votre
   base locale par SFTP vers le `APP_DB_PATH` choisi. Sinon l'application démarre
   sur une base vide.
6. **Fichiers déposés** : les dossiers `uploads/` (logos, photos, icônes) et
   `data/fichiers/` (pièces jointes) sont également hors versionnement. Soit vous
   les reprenez d'une archive de sauvegarde (§6), soit vous les copiez par SFTP.
7. **Compte administrateur** :
   - Si vous avez transféré votre base, le compte existe déjà → allez directement
     sur la page de connexion.
   - Sinon, ouvrez **`https://votre-domaine/?p=installation&key=<SETUP_SECRET>`** et créez
     le compte (e-mail + mot de passe d'au moins 8 caractères, `PASSWORD_MIN`).

---

## 4. Mises à jour (le workflow git)

- **Sur le serveur** : `git pull` (ou `./deploy.sh`, qui sauvegarde la base, fait un
  `git pull --ff-only` et vérifie la syntaxe PHP). C'est tout.
  - `lib/config.local.php`, `data/` et `uploads/` sont préservés (non versionnés).
  - Les **migrations de schéma** s'appliquent automatiquement à la première requête
    (versionnement `PRAGMA user_version`).

### Versions et canaux

- La version courante est dans le fichier **`VERSION`** (SemVer), affichée en bas de
  la barre latérale et dans **Paramètres → Mises à jour**.
- Deux **canaux** = deux branches git : **test** (`main`, où atterrit tout le travail
  courant) et **stable** (`stable`, avancée uniquement vers les états validés).
- Promotion d'une version stable : `./release.sh stable X.Y.Z` (fige `VERSION`, pose
  le tag `vX.Y.Z`, avance la branche `stable`, pousse).
- **Paramètres → Mises à jour** affiche la version installée et la version
  disponible sur le canal choisi ; **Paramètres → Serveur** donne le diagnostic
  `exec()`/`git`, les versions de PHP et de SQLite, l'état d'OPcache, la durée de
  vie des sessions (§7) et le réglage du seuil de recherche ci-dessous.
- Le canal par défaut est **stable** : une installation qu'on n'a pas réglée ne
  suit pas la branche de développement.
- **Mise à jour en un clic** depuis cette page (`maj_executer()`, `lib/maj.php`) :
  sauvegarde de la base (abandon si elle échoue), téléchargement de l'archive de
  la branche du canal, extraction, puis installation **en tout ou rien** : chaque
  fichier remplacé est d'abord copié de côté, et au premier échec le code est
  remis dans son état d'avant. Les fichiers **retirés du dépôt** sont supprimés
  du serveur, d'après la liste des fichiers installés la fois précédente
  (`maj_manifeste.json`, à côté de la base) — la toute première mise à jour par
  archive n'en supprime donc aucun. Migrations au premier chargement.
  `lib/config.local.php`, `data/` et `uploads/` ne sont jamais touchés.
  Deux conditions : le serveur doit savoir décompresser une archive
  (`maj_archive_possible()`), et la mise à jour web ne doit pas avoir été
  désactivée par `define('ALLOW_WEB_UPDATE', false)` dans `lib/config.local.php`.
  Sinon, la page l'indique et le déploiement se fait par `git pull`.

---

## 5. Utilisation

1. **Employés** : ajoutez chaque salarié (canton, supplément vacances, procédure de
   décompte, éventuel taux d'impôt à la source, date de naissance, N° AVS). La liste
   n'affiche par défaut que les employés **actifs** ; l'entonnoir de la colonne « Nom »
   montre les inactifs. Chaque employé porte une **pastille d'identité** — initiales sur
   une couleur déduite de son nom, remplaçable par une autre couleur ou par une photo
   recadrée depuis sa page.
2. **Fiches → Nouvelle fiche** : choisissez l'employé, le mois, les prestations
   (lignes quantité × unité × taux horaire). Le décompte est calculé et **figé**.
3. Sur une fiche : **Imprimer / PDF**, **Envoyer** par e-mail à l'employé, et — si la
   comptabilité est active — **lier l'écriture bancaire** qui l'a payée, comme on le fait
   pour une facture.
4. **Cotisations** : les totaux d'une année, regroupés par mois, trimestre,
   semestre ou année, et les charges de l'employeur. Le **tableau de bord**, lui,
   est décrit en 12 : il montre ce qui demande un geste, pas des totaux.
5. **Certificat de salaire** (page d'un employé) : récapitulatif annuel au format du
   formulaire 11, impression PDF, et **export XML** à importer dans l'application
   officielle *eCertificat de salaire CSI* pour produire les PDF certifiés. L'export de
   toute une année se fait depuis Paramètres → Exporter, ou par le menu « … »
   de la liste des fiches.
6. **Comptabilité** : créez vos comptes bancaires, importez les relevés au format
   **camt.053** (XML ISO 20022) ou l'export **CSV PostFinance**, lettrez les écritures
   (catégorie du plan comptable), définissez des **règles de lettrage
   automatiques** — sur le libellé, la contre-partie, la communication, le sens
   ou le montant, combinés en « et »/« ou », et rangées au glisser-déposer
   puisque la première qui correspond l'emporte —,
   ventilez par axes analytiques, et consultez les **comptes annuels** (résultat +
   patrimoine). Le libellé d'une écriture est long : la colonne « Texte » le
   résume, un clic sur une cellule la détaille, et l'icône posée à côté du
   titre de la colonne détaille — ou résume — toute la colonne d'un coup.
   D'un relevé camt.053 sont repris la contre-partie, la communication,
   la référence QR et la nature de l'opération ; l'écriture garde la trace de la
   provenance de sa contre-partie, selon qu'elle est déclarée par le relevé ou
   déduite de son libellé.
   Un exercice terminé se **clôture** depuis les comptes annuels
   (administrateurs) : ses écritures et celles des années antérieures ne
   peuvent plus changer de montant, de date, de compte ni de catégorie, ni
   être ajoutées ou supprimées — la base elle-même le refuse. Une sauvegarde
   précède la clôture ; seule la dernière année close peut être rouverte.
7. **Facturation** : débiteurs, factures avec **zone de paiement QR suisse**
   conforme (PDF), envoi par e-mail et relances. L'IBAN créancier vient du compte
   bancaire, partagé avec la comptabilité.
8. **Événements** : dates de tournée, avec leur **adresse** (rue, code postal)
   et leurs **heures de début et de fin** — facultatives, une date se pose
   souvent des mois avant que l'horaire soit connu. Projets (un artiste peut
   regrouper des sous-projets, et chacun peut porter une **icône** recadrée
   sur place, qui le représente ensuite dans les listes — notamment les
   campagnes ; un projet terminé se **met de côté** d'un interrupteur et cesse
   d'être proposé par défaut dans les menus, sans rien perdre de ce qui s'y
   rattache), suivi des déclarations **SUISA**, et **exports publics
   JSON/iCal** protégés par jeton — de quoi alimenter un site ou un agenda
   externe. Adresse et horaire y figurent au même titre que la ville ou la
   salle ; un événement *privé* n'y expose que sa date. Les heures se lisent en
   heure locale du lieu et partent en UTC dans le flux iCal (heure d'été
   comprise), l'événement restant une journée entière tant qu'aucune heure
   n'est renseignée.
   Chaque date porte aussi sa **feuille de route** : une liste ordonnée
   d'horaires, d'adresses, de contacts, de pièces jointes et de notes — ce
   qu'il faut avoir sous les yeux le jour même. Elle n'est **jamais publique**.
   Les pièces jointes (8 Mo maximum) sont rangées sous `data/`, hors des
   dossiers servis par le web, et ne se téléchargent que depuis l'application,
   connecté. Un **calendrier iCal de l'équipe**, avec son propre jeton, diffuse
   ces feuilles de route : chaque date y est une bande de journée portant la
   feuille entière, **le projet** sur son heure de représentation, et un
   événement daté par horaire du déroulé. Il montre aussi les
   dates en option et les non répertoriées, que l'export public tait — ce lien
   est un mot de passe, et le régénérer (Paramètres → Données → Synchronisation)
   coupe tous les abonnements d'un coup. Depuis la fiche de l'événement, la feuille se
   consulte dans la fenêtre d'aperçu partagée — celle d'un décompte de salaire
   — et s'imprime de là ; elle y reprend aussi les structures organisatrices et
   leurs contacts et leurs structures mères, pris dans le carnet d'adresses.
   De cette même fenêtre, **« Envoyer à tous les employés »** l'adresse par
   e-mail à l'équipe de la date, un message par personne (les adresses ne
   circulent pas entre elles), avec un compte rendu qui distingue les envoyés,
   les échecs et ceux qui n'ont pas d'adresse.
   Elle se compose sur la fiche, dans la carte **« Infos supplémentaires »** —
   on y saisit dans l'ordre où l'on a les informations ; ses lignes se
   réordonnent au **glisser-déposer** — par des flèches sur téléphone —, sans
   recharger la page. Les moments
   d'une journée de tournée (Départ, Get-in, Soundcheck, Repas, Show) sont
   proposés en suggestions sous le champ « Intitulé » d'un horaire. La feuille,
   elle, range tout par
   **section** — Infos publiques, Déroulé, Adresses, Contacts, Pièces jointes,
   Notes, Organisation —, à l'écran, au papier et dans la description du
   calendrier d'équipe : c'est la même feuille, elle n'est pas rangée de deux
   façons. L'heure de représentation prend sa place dans le déroulé, à son rang
   chronologique.
9. **Booking** : structures et contacts, tags, lieux géocodés sur une carte,
   et un bouton **Contacter** sur chaque fiche pour écrire à un contact précis —
   modèle de message, brouillon, **copies Cc et Cci** dépliables sous le
   destinataire, copie cachée à l'expéditeur, et une entrée d'historique à
   l'envoi, qui nomme aussi les copies. Une structure rattachée à une autre (salle d'un festival,
   antenne d'une faîtière) propose aussi les contacts de celle qui l'organise.
   Chaque structure porte un **statut** unique — *Contact privilégié*, *Actif*,
   *À vérifier*, *Ne pas contacter*, *Inactif* — qui décide si elle entre dans
   les envois. *À vérifier* reste contactable : il dit qu'on doute de ce qu'on a
   d'elle, et la fenêtre « Contacter » le rappelle avant qu'on écrive.
   La colonne « Ville » de la liste porte un entonnoir **« Lieu »** unique où
   l'on cherche un pays, une région, un département ou une ville, et où les
   valeurs cochées se cumulent (« Suisse ou Lyon »).
   Une **campagne** est une sélection de structures à démarcher pour un ou
   plusieurs projets, entre deux dates : on la compose avec les filtres de la
   liste des structures (dont « aucun tag » et « aucune campagne », pour
   n'approcher que ce qui ne l'a jamais été), on décoche ce qu'on ne veut pas,
   on ajoute au besoin une structure en cherchant son nom, puis on contacte
   ligne à ligne depuis la campagne elle-même — la fenêtre « Contacter » s'y
   ouvre, ou l'on marque la structure comme contactée à la main quand le
   démarchage s'est fait ailleurs. Sa jauge compte les prises de contact déjà
   consignées pour ces projets — e-mail comme appel noté à la main —, et chaque
   ligne porte son **suivi** : les boutons à cliquer tant que le contact reste
   à faire, puis la réponse reçue (sans réponse, pas intéressé, intéressé) une
   fois qu'il a eu lieu. Cette réponse se retrouve sur la fiche de la structure
   dans un cadre « Campagnes » — avec, en dessous, celles qui visent son
   organisateur ou les salles qu'elle organise. La liste des campagnes se
   cherche (nom, projet), se filtre (projet, année, état) et se lit en trois
   tranches — en cours, à venir, passées, les plus proches d'abord parmi celles
   à venir ; la sélection d'une campagne et son suivi affichent le tableau des
   structures, le même que la liste du booking, avec ses filtres, son tri, ses tags modifiables
   sur place et sa **modification groupée** — auxquels le suivi ajoute sa
   colonne « Suivi », qui se filtre sur les quatre états du démarchage (à
   contacter, sans réponse, pas intéressé, intéressé), les mêmes que découpe la
   jauge, et les campagnes de chaque structure, à ajouter ou retirer sur place.
   Étiquettes et campagnes se rattachent de la même façon partout : un « + »
   ouvre un champ qui se **cherche à la frappe**, et l'ajout se fait **sans
   recharger la page** — comme celui d'un employé ou d'une facture sur la fiche
   d'une date, d'une salle sur celle d'une structure, ou d'une information sur
   une feuille de route.
   Les **campagnes de mailing** avec désinscription, elles, envoient en masse
   et forment un sous-module à part (« Envois groupés »), activable séparément.
   Un envoi groupé se prépare depuis **Booking → Envois groupés**, bouton « Nouvel envoi
   groupé » : c'est la page qui montre la file d'attente et l'historique des
   envois, donc celle d'où l'on en lance un.
   Le lien de désinscription ouvre une page de confirmation avant d'agir : un
   antivirus de messagerie ou l'aperçu de lien d'un client mail suit les URL
   d'un message pour les inspecter, et désinscrirait la structure tout seul.
   Les adresses d'expédition du booking sont autant de **boîtes**, chacune avec
   son propre serveur SMTP (Paramètres → E-mails, carte « Boîtes d'envois externes »).
10. **Tri des listes** : un clic sur un en-tête de colonne trie la liste
    (structures, suivi d'une campagne, fiches, employés, événements, factures,
    écritures). Le tri se fait en base, pas sur la page affichée — il vaut donc
    pour tout le résultat, pagination comprise — et se mémorise comme les
    filtres, chaque liste ayant la sienne. Un troisième clic rend la liste à son
    ordre par défaut. Sur téléphone, où l'en-tête laisse place aux fiches, le
    tri n'est pas accessible.
11. **Sur téléphone**, une barre fixe coiffe l'écran : le menu, le logo réduit,
    le **nom du module** et, à droite, l'**action principale de la page** —
    celle que la barre d'outils met en évidence (« Nouvelle facture »,
    « Nouvel employé »…). Le titre de la page n'occupe donc plus une rangée à
    lui seul, et le geste le plus fréquent reste sous le pouce, au même endroit
    d'un écran à l'autre.
    Les grandes listes — structures, salaires, employés,
    événements, factures — s'y relisent en **fiches** plutôt qu'en tableau à
    faire défiler, chacune montrant les champs qui comptent pour elle. Un
    événement s'y présente exactement comme sur le tableau de bord et sur la
    fiche d'une structure : la date en pastille d'agenda, l'artiste, la ville,
    la salle, et son statut à droite. Les
    filtres passent derrière un bouton « Filtres » à côté de la recherche, le
    même qui sert aux vues carte ; il porte le nombre de filtres actifs, pour
    que panneau fermé on sache qu'on ne voit pas tout. Au-delà de 700 px de large, les tableaux
    complets reprennent.
12. **Tableau de bord** : une carte par sujet — prochains événements, SUISA,
    évolution financière, salaires à verser, factures émises, campagnes —
    chacune n'apparaissant que si son module est actif et lisible par le compte.
    Le bouton en haut à droite ouvre « Organiser les cartes » : on les range au
    **glisser-déposer** — par des flèches sur téléphone, où le glisser-déposer
    n'existe pas — et on décoche celles qu'on ne veut pas voir. À côté, un
    **« + »** déroule ce qui se crée depuis l'accueil : fiche de salaire,
    facture, événement, structure, campagne de booking, recherche de fonds —
    chaque entrée selon les modules actifs et vos droits. C'est un
    réglage **par compte**, pas un paramètre de l'association.
    Une carte ne s'étire pas : elle montre ce qui demande du travail et referme
    le reste sur une dernière ligne « et X autres » qui mène à la liste. La
    carte des campagnes, en particulier, ne montre que la saison en cours dès
    qu'une campagne y est active — y compris une campagne dont tout le monde est
    déjà contacté, dont les réponses peuvent encore bouger —, de la plus
    anciennement commencée à la plus récente, et annonce les prochaines d'une
    ligne.
    Ce qui **attend un geste** se détache sur fond ambre — une fiche à verser
    dont le mois est passé, une facture échue, une campagne ouverte, les
    déclarations SUISA à faire ; ce qui suit son cours reste à l'encre, et un
    total ne porte jamais de couleur.
13. **Recherche** (champ du tableau de bord ou `/`) : une seule saisie traverse
    employés, structures, contacts, factures, événements et projets. Plusieurs
    mots se cumulent, les accents sont ignorés.
14. **Imports** (`?p=import`, une seule page pour tous les modules) : fiches de
    salaire et factures (JSON — les pièces déjà présentes sont ignorées, jamais
    écrasées ; correspondance par n° AVS pour les fiches, par nom de structure
    pour les factures), écritures bancaires (CSV ou camt.053), agendas de
    tournée (CSV), carnet d'adresses des structures (CSV à colonnes libres,
    avec un assistant de correspondance), et la liste « ne pas contacter »
    (adresses collées). Le menu ne propose que ce que les modules actifs et vos
    droits autorisent. Les quatre premiers ont un bouton « Simuler » qui
    prévisualise sans rien enregistrer ; les deux imports du carnet d'adresses
    ont leur propre garde-fou (écran de correspondance, désinscription
    définitive).

### Mot de passe oublié

L'écran de connexion porte un lien **« J'ai oublié mon mot de passe »**. On y saisit
l'adresse du compte ; un lien à **usage unique**, valable **une heure**, est envoyé par
e-mail et mène à un écran de choix du nouveau mot de passe.

- L'écran répond **la même chose que le compte existe ou non** : ce formulaire ne doit
  pas permettre de savoir quelles adresses ont un compte.
- La base ne stocke que l'**empreinte** du jeton, jamais le jeton lui-même — comme pour
  un mot de passe. Il n'apparaît pas non plus dans le journal d'e-mails de développement.
- Une nouvelle demande **annule la précédente**, et le lien utilisé ne sert plus.
- Cinq demandes par heure au maximum, par adresse IP et par compte visé. Ce compteur est
  distinct de l'anti-force-brute de la connexion : demander une réinitialisation ne peut
  pas servir à enfermer quelqu'un dehors.
- En production, définissez **`APP_URL`** dans `lib/config.local.php`
  (`define('APP_URL', 'https://salaires.exemple.ch');`). Sans elle, le lien est construit
  depuis l'en-tête `Host` de la requête, que le client contrôle.

### Validation en deux étapes

Chacun peut, **depuis « Mon compte »**, demander un code à six chiffres en plus du
mot de passe à chaque connexion. Le code vient d'une application d'authentification
du téléphone (Google Authenticator, Aegis, 1Password… — TOTP, RFC 6238). Rien ne
l'impose : c'est le choix du titulaire du compte.

- **Activer** : la page affiche un QR code à scanner avec l'application, la même
  clé en clair à saisir à la main, et un lien `otpauth://` qui l'ajoute
  directement depuis le téléphone ; on confirme avec un
  premier code. Dix **codes de secours** à usage unique s'affichent alors **une seule
  fois** : à noter hors de l'ordinateur. La base n'en garde que l'empreinte.
- **Se connecter** : après le mot de passe, l'écran demande le code. Tant qu'il n'est
  pas donné (cinq minutes au plus), aucune page ne s'ouvre. Un code vaut 30 secondes,
  avec une tolérance de 30 secondes de part et d'autre pour une horloge un peu
  décalée, et ne sert qu'une fois. Les codes faux comptent dans le même
  anti-force-brute que les mots de passe faux. Sans le téléphone, un code de secours
  se saisit dans le même champ.
- **Désactiver** ou **tirer de nouveaux codes de secours** : sur « Mon compte », en
  confirmant par le mot de passe ou un code de l'application.
- **Téléphone et codes de secours perdus** : un administrateur réinitialise la
  validation du compte (Paramètres → Application → Utilisateurs, crayon du compte) ;
  le geste figure au journal d'activité. Le compte se reconnecte avec son seul mot
  de passe.
- **« Mot de passe oublié » ne la contourne pas** : il change le mot de passe, la
  connexion demande toujours le code.
- Le secret de l'application est **chiffré en base** comme les autres secrets
  (`lib/secrets.php`) : une sauvegarde restaurée ailleurs sans sa clé rend la
  validation inutilisable, et un administrateur doit la réinitialiser.

Les comptes se gèrent dans **Paramètres → Application → Utilisateurs**. Chacun reçoit des droits de
**lecture ou écriture, module par module** ; un nouveau compte démarre **sans aucun
droit**, et il doit toujours rester au moins un administrateur. Les modules eux-mêmes
s'activent dans **Paramètres → Modules**, indépendamment de ces droits.

La liste se lit d'abord : identité, droits par module, dernière connexion, date de
création. Le **crayon** ouvre l'édition d'une ligne — prénom, nom, adresse e-mail,
mot de passe et droits s'y règlent d'un seul enregistrement (un mot de passe laissé
vide reste inchangé). Changer l'adresse d'un compte invalide les liens de
réinitialisation encore en attente, envoyés à l'ancienne.

Le bouton **« Nouveau compte »**, dans la barre de la carte, ouvre une ligne de
saisie en bas du tableau ; le compte créé s'y range sans recharger la page. Sur un
téléphone, chaque compte se présente en bloc — son nom, puis un droit par ligne —
faute de place pour huit colonnes de droits.

### Les lignes du décompte (postes salariaux)

Tout se règle sur une seule page, **Paramètres → Valeurs et libellés → Lignes du décompte** : les
lignes elles-mêmes *et* le taux que chacune applique, pour l'**année choisie en haut
de page**. On peut ajouter une ligne, la renommer, la réordonner **en la glissant**,
ou l'éteindre d'un interrupteur — ce qui permet d'adapter la paie à un autre canton
ou à une autre caisse. Les lignes sont séparées en deux parties, **déductions
employé** et **charges patronales**, comme sur le décompte.

La liste s'affiche en lecture, réduite à l'essentiel : son état, son libellé, son
taux. Le **crayon** ouvre le formulaire d'une ligne : c'est là que se modifient son
taux de l'année, ses paliers d'âge s'il en a, l'option « masquer à 0 » — et là que
se trouve la suppression, à côté d'Enregistrer. Chaque poste déclare :

- sa **nature** (déduction employé ou charge patronale) ;
- son **mode de calcul** : taux de l'année, deux taux selon le seuil d'heures (LAA),
  taux propre à l'employé (impôt à la source), ou barème par tranche d'âge (LPP) ;
- sa **base** : le salaire brut ou le **salaire coordonné** ;
- la **case du certificat de salaire** qu'il alimente (9, 10.1, 12) et son
  **regroupement comptable** (OCAS…), pour que l'ajout d'une ligne n'échappe ni au
  formulaire officiel ni aux récapitulatifs.

Un poste déjà utilisé par une fiche n'est jamais supprimé, seulement désactivé :
l'historique reste lisible.

### Les taux

Les taux sont **propres à chaque année** : le sélecteur en haut de la page choisit
celle qu'on regarde et qu'on modifie. Une année jamais configurée reprend les valeurs
de la précédente jusqu'à ce qu'on en enregistre une.

- **Impôt à la source** : prélevé uniquement si la procédure « Ordinaire avec impôt
  à la source » est choisie, au taux défini sur la fiche employé.
- **LAA** : deux taux selon le total d'heures du mois (réduit si ≤ jours ÷ 7 × 8,
  sinon plein) ; le bon taux est choisi automatiquement à la création de la fiche.
- **LPP** : taux unique par défaut, ou **barème par âge** — les tranches et leurs
  taux sont saisis par l'employeur, année par année, ainsi que l'**âge de référence**
  (âge atteint dans l'année, ou âge révolu au mois de la fiche).
- **Salaire coordonné** : déduction de coordination et plafond, en **francs par an**.
  Tous deux à **0** par défaut : le salaire coordonné vaut alors le brut.

> Une fiche déjà créée **conserve ses montants ET ses taux figés à sa création**,
> ainsi que le libellé de chacune de ses lignes. Modifier la grille ou un poste
> n'affecte que les fiches futures — les montants passés restent exacts.

### Recalculer des fiches existantes

Pour appliquer un changement de taux ou de poste à des fiches **déjà enregistrées**,
il faut le demander explicitement : **Paramètres → Valeurs et libellés → recalcul des fiches**
(`?p=fiches_recalculer`). La page liste, pour l'année choisie, les seules fiches dont
les montants changeraient, avec l'**avant et l'après** côte à côte et le nombre de
fiches concernées. Les fiches **déjà payées ne sont pas cochées par défaut**, et la
base est **sauvegardée automatiquement** juste avant l'écriture.

### Charges patronales (employeur)

La part employeur (AVS/AI/APG, AC, allocations familiales, maternité, LAA, frais,
CPE, LFP, LPP — et tout poste ajouté) se saisit dans la même page, sous
« Charge patronale ». Elle alimente le **coût total employeur**
sur chaque fiche et les **charges à verser** par destinataire (OCAS, LPP, LAA) dans
le tableau de bord.

> Les taux par défaut sont indicatifs (valeurs genevoises). **Confirmez-les avec
> votre affiliation OCAS et votre caisse LPP/LAA.**

### Recherche dans les listes

**Paramètres → Serveur** fixe le nombre de lignes en dessous duquel une liste est
envoyée entière au navigateur : la recherche et le changement de page y sont alors
instantanés, sans aller-retour. Au-dessus, la liste est paginée par le serveur et
la recherche part sur **Entrée** (ou un clic sur la loupe).

La page affiche le volume réel de chaque liste et son mode actuel, pour que le
choix se fasse sur des chiffres. Repères mesurés sur 2 965 structures en mode
navigateur : 207 Ko transférés, 268 ms de chargement, 21 ms par frappe, mais
89 600 éléments gardés en mémoire — ce qui peut peser sur un appareil modeste.
Par défaut **4000** ; `0` force toutes les listes côté serveur, et la valeur est
plafonnée à **20 000**. Le réglage vit en base : le modifier ne demande aucun
déploiement.

### Apparence

**Paramètres → Apparence** propose trois thèmes : **clair**, **sombre**, ou
**automatique** (suit le réglage clair/sombre du système). Le choix vaut pour
toute l'installation, comme les couleurs et le fond, et n'est modifiable que par
un administrateur. Les couleurs principale et de mise en évidence restent celles
que vous avez choisies : leurs variantes sombres en sont dérivées
automatiquement, de même que la variante du logo utilisée dans la barre latérale.

**Le rail de navigation se replie**, et cela ne se règle pas ici : un chevron
posé sur son bord droit le réduit à ses vignettes, et le même bouton le rouvre.
En rail réduit, survoler une vignette ouvre le nom du module et ses pages dans
un panneau, et la loupe rouvre le rail plutôt que de chercher. Le choix est
retenu **par navigateur** — c'est un réglage de poste de travail, pas une
préférence du compte : deux personnes sur la même installation, ou la même
personne sur deux machines, peuvent en décider autrement. Sur téléphone, où le
rail est déjà un tiroir, le chevron ne s'affiche pas.

Elle règle aussi la **densité des tableaux** — *dense*, *normal* ou *large* —,
c'est-à-dire la hauteur des lignes dans toutes les listes : « dense » en fait
tenir un quart de plus à l'écran, « large » les aère d'autant. Seul le retrait
vertical change ; les colonnes restent alignées.

La même page règle les **couleurs des modules** : chacun porte sa teinte — le
rail de navigation, le titre de ses pages, ses accents —, ou bien toute
l'application s'en tient à la couleur principale, au choix. La couleur de mise
en évidence, elle, ne change jamais d'un module à l'autre.

**Paramètres → Employeur** accepte quatre logos : deux pour les affichages en
grand (fiches de salaire, factures, e-mails, écran de connexion) sur fond clair
et sur fond sombre, et deux **versions réduites facultatives** pour les endroits
où le logo est minuscule — la favicone de l'onglet, la barre supérieure du
téléphone, et le **rail replié**, large de 68px, où un logo en largeur se réduit
à une ligne illisible. Un monogramme carré y reste lisible. Le rail déplié, lui,
montre le logo normal : il a la place d'une signature. Les deux tiennent dans
44px de haut, la mesure du rail. Sans versions réduites,
les logos normaux servent partout ; à défaut de tout logo, c'est le nom de
l'employeur qui s'affiche. La favicone suit le thème du **système**, pas celui
réglé dans l'application : c'est le navigateur qui dessine l'onglet. Elle tient
en deux liens `rel="icon"`, fond sombre d'abord — le support de l'attribut
`media` sur une favicone est inégal, et un navigateur qui l'ignore retient le
dernier lien, qui doit donc être la variante pour fond clair.

À l'écran, un logo **suit le thème de l'application** : une fiche de salaire ou
une facture consultée en thème sombre montre la variante pour fond sombre. Les
documents, eux, ne suivent rien — l'aperçu imprimable d'une fiche, le PDF d'une
facture et l'e-mail qui porte une fiche sont sur fond blanc, et gardent la
variante pour fond clair quel que soit le thème.

**Le fond se choisit** dans la même page, entre sept décors calculés et une
image personnalisée :

| Fond | Ce que c'est |
| --- | --- |
| **Maillage** (défaut) | Quatre taches de couleur très floutées et un grain léger — un champ de couleur, sans forme reconnaissable. |
| **Vagues** | Le décor historique de l'application, des vagues SVG superposées. |
| **Grille** | Un quadrillage fin qui s'efface vers les bords, deux halos diffus. |
| **Courbes de niveau** | Des lignes parallèles qui ondulent, comme une carte topographique. |
| **Pois** | Une trame de points réguliers, six d'entre eux accentués. |
| **Anneaux** | Des cercles concentriques partis du coin bas gauche, comme une onde. |
| **Strates** | Cinq bandes inclinées et floutées — des aplats, là où les autres tiennent au trait. |
| **Image personnalisée** | Une image envoyée (2 Mo max), avec deux effets combinables : éclaircie et floutée. |

Les sept décors sont **calculés** à partir des couleurs ci-dessus (SVG en
ligne, aucun fichier à servir) : ils suivent le thème clair/sombre et se posent
aussi derrière les écrans hors session — connexion, mot de passe oublié.
L'image personnalisée, elle, ne s'affiche qu'une fois connecté ; ces écrans-là
gardent alors le décor par défaut. Un aperçu, dans la page, montre le fond
choisi avant d'enregistrer.

**Et leurs couleurs se choisissent aussi**, sur la bascule à pastilles juste
en dessous : un décor ne connaît que deux teintes, et ce réglage dit lesquelles.

| Couleurs | Pour quoi faire |
| --- | --- |
| **Principale et mise en évidence** (défaut) | Ce que faisaient les décors jusqu'ici. |
| **Principale** / **Mise en évidence** | Une seule teinte, en deux nuances — un décor qui ne dit qu'une couleur. |
| **Encre** | Du gris : le décor ne dispute plus rien aux couleurs de l'interface. |
| **Encre et principale**, **Surface et principale**, **Surface et encre** | Une teinte neutre et une couleur. Avec la surface, le décor passe ton sur ton — le plus discret de tous. |

Aucun de ces combos n'écrit de couleur : ils recombinent des teintes déjà
dérivées de celles de l'employeur, et suivent donc le thème comme le reste.

Pour qui touche au CSS : toutes les couleurs passent par des tokens définis en
tête d'`assets/css/01-base.css`, chacun sous la forme `light-dark(clair,
sombre)` — une seule déclaration pour les deux thèmes (il faut Safari ≥ 17.5
ou Chrome ≥ 123). Écrire une
couleur de fond en dur dans une règle produit un aplat clair au milieu d'une page
sombre — `php tests/run.php` le refuse. Même discipline pour les **tailles de
texte** : sept crans (`--fs-tiny` … `--fs-huge`), jamais une valeur, et la
feuille n'en écrit plus une seule. Une taille en dur dit la même chose que le
token le jour où on l'écrit, et plus la même le jour où le token bouge ; une
taille entre deux crans ne se distingue sur aucune capture, et c'est par elle
que l'échelle se dissout. Si le besoin est réel, il devient un cran.
`tests/tailles_texte_test.php` refuse les deux, en `px` comme en `em`.
`tests/css_test.php` n'admet qu'un `!important`, celui de `[hidden]`, et
plafonne les couleurs écrites en dur hors tokens (blanc sur fond coloré, papier
des documents imprimés, ombres) : le plafond peut baisser, jamais monter. Il
tient aussi les trois échelles d'`01-base.css` : les calques (`--z-…`, tout
`z-index` de 10 ou plus), les espacements (`--esp-1` … `--esp-5`, avec un
plafond pour les valeurs hors échelle) et les points de rupture (480, 700,
800, 900, 1100, 1300, 1400 px, aucun autre).

---

## 6. Sauvegarde

**Paramètres → Données → Sauvegardes** (administrateurs) réunit tout ce qui
protège la base entière : la télécharger, la date du dernier téléchargement et
le rappel, les copies gardées sur le serveur, et la restauration. « Télécharger »
produit une **archive** qui contient tout ce qu'il faut pour repartir :

| dans l'archive | contenu |
| --- | --- |
| `base.sqlite` | la base entière, instantané cohérent pris par `VACUUM INTO` (indépendant du WAL) |
| `uploads/` | logos, photos d'employés, icônes de projet, feuilles SUISA |
| `data/fichiers/` | pièces jointes des feuilles de route et **justificatifs comptables**, servis par une route authentifiée |
| `SAUVEGARDE.txt` | ce que contient l'archive et la marche à suivre pour la restaurer |

La base seule ne suffirait pas : elle mémorise l'**emplacement** des fichiers
déposés, jamais leur contenu. Une base restaurée sans eux rend une application
aux images cassées et aux pièces jointes introuvables.

Le format est un **ZIP** ; sur un hébergement dépourvu de l'extension `zip`, un
**TAR.GZ** (extension `phar`, présente par défaut). Si aucune des deux n'est
disponible, le téléchargement retombe sur la base seule et la page le
signale — les fichiers déposés sont alors à copier à part.

### Restaurer

Carte **« Restaurer une sauvegarde »** de la même page : on dépose l'archive,
et l'application fait le reste. Réservé à l'**administration** (écriture sur le
cœur), comme la sauvegarde dont c'est l'inverse.

C'est la seule opération qui **remplace** la base au lieu d'y ajouter — d'où
trois garde-fous, dans cet ordre :

1. l'archive est **vérifiée avant** que rien ne soit touché (format reconnu à
   ses premiers octets et non à son nom, base intègre, tables de l'application
   présentes) : une archive douteuse échoue sans avoir rien remplacé ;
2. la base actuelle est **mise de côté** dans un `.sqlite.bak` à côté d'elle, et
   son nom est affiché à la fin — se tromper de fichier reste rattrapable ;
3. les fichiers déposés de l'archive sont **ajoutés**, le dossier n'est jamais
   vidé d'abord : une sauvegarde « base seule » n'efface aucun logo. Une archive
   ne peut écrire que dans `uploads/` et `data/fichiers/`.

Une sauvegarde plus ancienne est mise à jour automatiquement (migrations). La
session est fermée à la fin : les comptes de la base restaurée ne sont pas
forcément ceux d'avant, et l'écran de connexion est le signal le plus clair que
la base a changé.

> Sur un hébergement mutualisé, la limite de téléversement (souvent quelques
> mégaoctets) peut être inférieure au poids de l'archive. L'écran affiche la
> limite du serveur et le dit quand elle est dépassée ; dans ce cas, la
> restauration **à la main** reste possible — et c'est aussi la marche à suivre
> quand l'application ne s'ouvre plus du tout.

**À la main** : mettre l'application hors ligne, copier `base.sqlite` à
l'emplacement défini par `APP_DB_PATH` (en supprimant les `-wal`/`-shm` qui
l'accompagnent), décompresser `uploads/` et `data/fichiers/` à la racine du
projet, puis rouvrir — les migrations éventuelles se jouent seules. C'est la
procédure écrite dans le `SAUVEGARDE.txt` de chaque archive.

`lib/config.local.php` n'est **pas** dans l'archive : il porte le secret
d'installation et l'emplacement de la base, et se conserve à part.

> **Une sauvegarde se range comme un document confidentiel.** Elle porte toute
> la base : salaires nominatifs, carnet d'adresses. Les mots de passe des
> **comptes de connexion** n'y sont qu'en empreinte bcrypt ; ceux des **boîtes
> d'envoi** (SMTP) y sont **chiffrés** avec une clé qui reste sur le serveur
> (voir § 7) — restaurée sur un autre serveur, la base les rend illisibles et
> Paramètres → E-mails demande de les ressaisir.

**Chiffrer la sauvegarde (facultatif).** Une case sous la description ;
cochée, elle demande une phrase secrète, saisie deux fois, qui chiffre
l'archive en AES-256 : `base.sqlite` et les fichiers déposés ne
s'ouvrent qu'avec elle, la note `SAUVEGARDE.txt` reste lisible. Elle n'est
conservée **nulle part** — perdue, l'archive est perdue. La restauration la
demande ; pour ouvrir l'archive à la main, il faut un
outil qui lit le ZIP chiffré en AES (7-Zip, Keka, WinRAR…), l'utilitaire
intégré de macOS ou de Windows n'y parvient pas. Réservé au format ZIP, et aux
serveurs dont l'extension `zip` sait chiffrer : sinon la case n'apparaît pas.

À conserver régulièrement en lieu sûr. La page affiche la date du dernier
téléchargement. Quand il remonte à plus de 30 jours, ou qu'aucun n'a été
enregistré, le tableau de bord le rappelle aux administrateurs ; le délai se
règle sur la même page (1 à 365 jours), la constante `SAUVEGARDE_RAPPEL_JOURS`
n'en donnant que la valeur par défaut.

**Copies automatiques.** Avant une mise à jour, un import, une fusion de
doublons, un recalcul de fiches, une clôture d'exercice ou une restauration, l'application copie la base
dans un `.sqlite.bak` à côté d'elle (`sauvegarder_base()`). Seules les **10 plus
récentes** sont gardées (`SAUVEGARDES_AUTO_MAX`, réglable dans
`lib/config.local.php`) : chacune est une copie intégrale de la base. Elles
restent sur le serveur et disparaissent avec lui — elles ne remplacent pas la
sauvegarde complète. La carte **« Copies sur le serveur »** de Paramètres →
Sauvegardes les liste avec leur date, leur motif et leur taille,
en crée une à la demande (« Créer une copie », qui compte dans le
plafond), **restaure** celle qu'on choisit et, au crayon, permet d'en
supprimer. Restaurer une copie remplace la base comme une restauration
d'archive — la base actuelle devient d'abord une copie de plus, et l'on est
déconnecté —, mais ne touche pas aux fichiers déposés, qu'une copie ne
contient pas. Quand la copie la plus récente est celle qu'une restauration a
posée, son bouton devient « Annuler la restauration ». Seuls les fichiers de cette
liste peuvent être supprimés, jamais la base ni un autre fichier du dossier.

---

## 7. Sécurité

- Mots de passe **hachés** (bcrypt, coût 12) ; minimum 8 caractères (`PASSWORD_MIN`).
- **Anti-force-brute** : blocage temporaire après 5 échecs sur 15 minutes, compté
  **par adresse IP et par e-mail** — sinon un attaquant changeant d'IP visait un
  même compte sans jamais être freiné.
- **Validation en deux étapes** facultative, compte par compte (TOTP et codes de
  secours, § 5 « Validation en deux étapes »).
- **Sessions** : expiration après 60 min d'inactivité et 24 h de durée de vie max
  par défaut (`SESSION_IDLE` / `SESSION_ABSOLUTE`), **réglables dans
  Paramètres → Serveur** et bornées par le code (5 min à 30 jours d'inactivité,
  1 h à 90 jours de durée de vie) ; cookie `HttpOnly` + `SameSite=Lax` +
  `Secure` en HTTPS.
  Les fichiers de session sont écrits dans **`data/sessions/`**, et non dans le
  répertoire temporaire de la machine : sur un hébergement mutualisé, celui-ci
  est partagé, et le ramasse-miettes d'un autre site — avec sa propre durée de
  vie — y effaçait nos sessions. `session.gc_maxlifetime` est aligné sur
  l'inactivité tolérée, sans quoi PHP les supprimait au bout de 24 minutes
  quelle que soit la valeur réglée ici.
- **CSRF** sur tous les formulaires.
- **Exports CSV neutralisés** : une cellule qui commence par `=`, `+`, `-`, `@`,
  une tabulation ou un retour chariot reçoit une apostrophe en tête, pour qu'un
  tableur ne la lise pas comme une formule (`csv_ecrire()`). C'est le texte
  d'un virement importé qui l'exige : le payeur le choisit. Montants et
  numéros de téléphone, sans lettre, passent tels quels.
- **HTTPS forcé** + en-tête HSTS ; en-têtes de sécurité (X-Frame-Options,
  X-Content-Type-Options, Referrer-Policy).
- **CSP à nonce** : `script-src` n'accepte plus `'unsafe-inline'`. Chaque `<script>`
  inline porte un jeton aléatoire propre à la requête (`csp_nonce()`), qu'un script
  injecté ne peut pas deviner. Les comportements des vues sont déclaratifs
  (`data-confirm`, `data-print`…) et implémentés dans `assets/app.js` — un attribut
  `onclick=` réintroduirait le trou, aussi `tests/csp_test.php` en interdit-il
  l'apparition.
- **Écran d'installation** protégé par `SETUP_SECRET`.
- **Base de données hors racine web** (via `APP_DB_PATH`). En complément,
  `.htaccess` refuse l'accès direct : `data/`, `lib/`, `views/`, `tests/`,
  `scripts/` et `vendor/` en entier (les scripts de maintenance refusent en
  outre de tourner hors ligne de commande), l'exécution de
  tout script dans `uploads/`, les fichiers `.sqlite`/`.log`/`.bak`/`.md`, les
  fichiers commençant par un point, ainsi que `composer.json`/`.lock` et
  `config.local.php`. Le `data/.htaccess` est versionné **et** recréé par
  l'application s'il manque, pour qu'un déploiement partiel ne laisse pas la base
  exposée.
- Uploads de logos validés (type image réel, 2 Mo max).
- **Mots de passe des boîtes d'envoi chiffrés en base** (AES-256-GCM,
  `lib/secrets.php`) : un serveur SMTP réclame le mot de passe lui-même, on ne
  peut donc pas n'en garder qu'une empreinte. La clé n'est pas dans la base :
  constante `SECRETS_CLE` de `lib/config.local.php` (32 octets en base64) si
  elle est définie, sinon un fichier `<base>.cle.php` créé à côté de la base au
  premier besoin, lisible par le seul propriétaire et ignoré par git. Une copie
  de la base ou une sauvegarde qui fuit ne livre donc plus les boîtes d'envoi ;
  un accès au disque du serveur, si. **Les secrets de la validation en deux
  étapes** aussi. **Les n° AVS** (employés et copie figée
  de chaque fiche) sont chiffrés de la même façon. Une sauvegarde **protégée
  par une phrase secrète** emporte la clé, et la restauration la reprend : c'est
  la façon sûre de déménager. **Ne perdez pas ce fichier** si vous déménagez
  avec une sauvegarde sans phrase : sans lui, les mots de passe et les n° AVS
  sont à ressaisir.
- **Journal d'activité** (Paramètres → Application → Journal, administrateurs) :
  chaque requête qui modifie quelque chose — enregistrer, supprimer, envoyer —
  y laisse le compte, la date, la route, l'identifiant visé et l'issue (fait
  ou refusé). Jamais le contenu du formulaire. Conservé cinq ans.
  **Les erreurs du serveur** y figurent aussi, dans une carte en tête : en
  production elles ne s'affichent pas, et le journal d'erreurs de PHP d'un
  hébergement mutualisé, personne ne le lit. Une ligne par erreur distincte
  (message, fichier et ligne, page, compte, nombre de fois) ; le tableau de
  bord signale aux administrateurs celles qui n'ont pas encore été vues.
- **Suppressions gardées par le serveur** : ce qui ne doit pas être supprimé
  (une fiche payée, une facture émise, un employé qui a des fiches, le dernier
  administrateur) est refusé par la route, pas seulement caché dans
  l'interface — `tests/journal_test.php` vérifie que ces gardes restent dans le
  code.

> Les données employés (`data/`), les logos (`uploads/`) et la config locale
> (`lib/config.local.php`) sont **exclus du dépôt git** par `.gitignore`.

---

## 8. Développement / test en local

```bash
php -S 127.0.0.1:8000
```

Puis ouvrez http://127.0.0.1:8000. Sans `lib/config.local.php`, l'environnement est
détecté comme **dev** (erreurs affichées, e-mails journalisés dans
`data/emails_envoyes.log` au lieu d'être envoyés).

Lancer l'analyse syntaxique de tout le projet **et** toute la suite de tests
(c'est la commande de l'intégration continue ; code de sortie ≠ 0 au moindre échec) :

```bash
php tests/run.php
```

Le JavaScript y passe aussi : `tests/javascript_test.php` fait compiler
`assets/*.js` et chaque `<script>` des vues par un vrai moteur — Node s'il est
installé (c'est le cas sur la CI), sinon JavaScriptCore via `osascript` sur un
Mac. Sans moteur, le test l'annonce (« ignoré ») ; en CI, il échoue.

Et dans un vrai navigateur : `tests/navigateur_test.php` pilote un Chrome
sans fenêtre, parcourt l'application en suivant ses liens, ouvre menus et
crayons, et relève toute erreur JavaScript, de console ou de CSP, ainsi que
tout champ visible sans nom accessible (ni libellé, ni `aria-label`). Sans
Chrome, il l'annonce et passe ; en CI, il échoue. `CHROME_BIN` désigne un
autre exécutable.

Pour un chantier sur la feuille de style, `scripts/releve_styles.php` relève
les styles calculés de chaque élément de chaque page (base de démonstration
neuve, ordinateur, tablette et téléphone, clair et sombre) puis compare deux
relevés : un rangement qui ne devait rien changer le prouve.
```bash
php scripts/releve_styles.php releve avant.json --racine=/copie/du/depot
php scripts/releve_styles.php releve apres.json
php scripts/releve_styles.php compare avant.json apres.json
```

Toutes les pages aussi : `tests/pages_test.php` fabrique une base de
démonstration neuve dans un dossier temporaire, lance un serveur intégré
branché dessus, se connecte en administrateur et ouvre chaque route GET de la
table de routage, avec sa recherche et chacun de ses tris. Il ne vérifie pas ce
que la page dit, seulement qu'elle se rend sans erreur PHP. Puis il **envoie
chaque formulaire** trouvé sur ces pages, un par bouton d'envoi, champs
obligatoires remplis, suppressions en dernier (il les fait vraiment : la base
est jetable). Enfin il **ajoute une balise** `"'><x-xss>` à chaque colonne de
texte libre de la base et rouvre toutes les pages : la balise doit ressortir
échappée partout. Pour la liste de ce qui redirige au lieu de s'afficher :
`LASSO_PAGES_DETAIL=1 php tests/pages_test.php`.

> Le serveur intégré de PHP ne lit pas les `.htaccess` : en local, les dossiers
> protégés restent accessibles. Sans incidence en production sous Apache.

### Une base de démonstration (sans aucune donnée réelle)

Pour montrer, essayer ou déboguer l'application sans ouvrir les vraies données —
ni salaire, ni n° AVS, ni adresse, ni contact :

```bash
php scripts/base_demo.php
```

Le script fabrique `data/demo.sqlite` : une association inventée de toutes
pièces (« Association Grand-Vent »), avec ses personnes, ses structures, ses
employés et leurs fiches, un an et demi d'écritures, des pièces dans leurs trois
états, des factures, une saison d'événements, deux campagnes de démarchage et
des demandes de subvention. Toutes les adresses e-mail sont en `.test`
(RFC 2606), qui ne peut recevoir aucun message. Le tirage est déterministe :
deux exécutions donnent exactement la même base.

Pour y brancher l'application, dans `lib/config.local.php` :

```php
if (!defined('APP_DB_PATH')) define('APP_DB_PATH', __DIR__ . '/../data/demo.sqlite');
```

puis commentez cette ligne pour revenir à la vraie base.

> ⚠️ **La garde `if (!defined(...))` n'est pas décorative.** Chaque fichier de
> tests pose d'abord sa propre `APP_DB_PATH` (une base temporaire) ; un
> `define()` nu dans `lib/config.local.php` la redéfinit par-dessus, PHP émet un
> avertissement au beau milieu de la sortie, et deux tests tombent sans que rien
> ne soit cassé dans l'application. Même raison pour `APP_ENV` — voir le
> commentaire en tête de `tests/migrations_test.php`. Les comptes sont
`admin@`, `tresorier@` et `booking@grand-vent.test`, mot de passe `demo1234`
(trois jeux de droits différents, pour voir ce que chacun voit).

| option | effet |
| --- | --- |
| `php scripts/base_demo.php /chemin/x.sqlite` | écrit ailleurs que dans `data/` |
| `--ecraser` | refait la base par-dessus une existante |
| `--sans-scan` | ne fabrique aucun faux justificatif dans `data/fichiers` |

Le script **refuse** d'écrire sur un fichier nommé `database.sqlite`, et refuse
d'écraser un fichier existant sans `--ecraser` : aucune faute de frappe ne peut
détruire les vraies données. `tests/base_demo_test.php` le vérifie, en même
temps qu'il vérifie que la base produite tient debout — c'est ce qui empêche le
générateur de pourrir en silence au prochain changement de schéma.

### La documentation du dépôt

| fichier | à lire quand |
| --- | --- |
| `CLAUDE.md` | avant de toucher au code : architecture, domaine (paie suisse), pièges |
| `docs/UI.md` | avant d'écrire un écran : comment l'application modifie une ligne, en supprime une, les réordonne, ouvre une fenêtre, imprime un document |
| `docs/DECISIONS.md` | avant de toucher au schéma, à l'environnement ou à la CSP : le « pourquoi » des choix structurants et des impasses déjà rencontrées |
| `docs/NOMMAGE.md` | avant d'ajouter un écran : comment se nomment une route, une vue, une fonction. `tests/nommage_test.php` vérifie la convention à chaque exécution de la suite |
| `docs/SPEC_PERMISSIONS.md` | modules, droits de lecture/écriture, rôle du module `coeur` |
| `docs/SPEC_BOOKING.md`, `docs/SPEC_EVENEMENTS.md`, `docs/SPEC_FACTURATION.md`, `docs/SPEC_SUBVENTIONS.md` | le besoin cadré avec l'utilisateur pour ces quatre modules : le « pourquoi » d'un modèle de données ou d'une règle métier. Le code y renvoie (`voir docs/SPEC_EVENEMENTS.md §5`), mais l'application a évolué depuis — en cas de désaccord, le code fait foi |
| `docs/SPEC_PIECES.md`, `docs/SPEC_PERSONNES.md` | les justificatifs de la comptabilité, et la personne comme objet à part entière. Livrés ; comme les quatre précédents, en cas de désaccord c'est le code qui fait foi. Chacun se termine par ce qu'on a appris en le faisant |

`docs/UI.md` se met à jour **en même temps** que la convention qu'il décrit :
c'est ce qui évite de redécider à chaque page.

---

## 9. Limites connues

- L'impôt à la source utilise un **taux unique** par employé (pas de barème officiel
  par tranche) — à confirmer avec une fiducaire si nécessaire.
- Le lien « J'ai oublié mon mot de passe » suppose que **l'envoi d'e-mails fonctionne**
  (adresse d'expédition renseignée dans Paramètres → E-mails, et SMTP configuré en
  production). Sans cela, l'écran répond la même chose mais aucun message ne part —
  l'échec n'est visible que dans le journal d'erreurs du serveur. Un administrateur
  peut toujours réinitialiser un mot de passe depuis Paramètres → Application
  → Utilisateurs.
- Une sauvegarde n'est chiffrée que si l'on donne une phrase secrète au téléchargement, et seulement au format ZIP ; sans elle, salaires et adresses y sont lisibles.
