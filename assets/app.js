// Fonctions JS partagées entre plusieurs pages — chargé une seule fois depuis
// views/layout.php. Garder ce fichier minimal : une fonction ici doit être
// utilisée par au moins deux vues, sinon elle reste locale à sa vue.

// ÉTAT DU RAIL — large, ou réduit à ses vignettes (le chevron posé sur le
// filet de droite, views/layout.php).
//
// La classe est posée sur <html> AVANT le premier rendu : ce fichier est chargé
// dans <head> sans defer, donc il s'exécute avant que le rail ne se peigne. Lue
// au DOMContentLoaded, elle aurait montré le rail large une fraction de seconde
// avant de le refermer — à chaque page, puisque chaque clic recharge (pas de
// SPA).
//
// localStorage et non la base : c'est un réglage de poste de travail, comme la
// position de défilement du rail (sessionStorage, plus bas), pas une préférence
// du compte qui devrait le suivre d'une machine à l'autre. En navigation privée
// l'accès peut lever — le rail s'ouvre, et c'est tout.
const LASSO_RAIL_CLE = 'lasso-rail-reduit';
try {
    if (localStorage.getItem(LASSO_RAIL_CLE) === '1') {
        document.documentElement.classList.add('rail-reduit');
    }
} catch (e) {}

// Déplie ou replie une boîte EN ANIMANT SA HAUTEUR, et rend la main au CSS une
// fois arrivée. Partagée par les sous-pages du rail et par la branche d'un
// entonnoir arborescent : un seul geste à l'écran, une seule recette ici.
//
// Une transition part d'une valeur vers une autre, et « auto » n'en est pas
// une : on mesure donc la hauteur courante, on la fige, on bascule l'état, on
// pose la hauteur visée, et on efface tout à l'arrivée — sans quoi une boîte
// restée figée à sa hauteur du moment ne suivrait plus son contenu.
//
// ⚠️ Pourquoi pas « grid-template-rows: 0fr → 1fr », qui ne demanderait aucun
// script : mesuré des deux côtés, cette transition-là reste bloquée à zéro ici,
// alors que la même règle donne la bonne hauteur dès qu'on lui ôte sa
// transition. Et pas un max-height non plus : sa vitesse dépendrait du nombre
// de lignes.
//
// $apres : appelé une fois l'animation finie — c'est là, et pas avant, qu'on
// replace ce qui doit se voir (voir le rail plus bas).
function lassoPlierAnime(boite, plier, basculer, apres) {
    boite.style.height = boite.getBoundingClientRect().height + 'px';
    void boite.offsetHeight;                       // fige le point de départ
    basculer();
    boite.style.height = (plier ? 0 : boite.scrollHeight) + 'px';
    boite.addEventListener('transitionend', function fin(ev) {
        if (ev.target !== boite || ev.propertyName !== 'height') return;
        boite.removeEventListener('transitionend', fin);
        boite.style.height = '';                   // rendue au CSS
        if (apres) apres();
    });
}

window.addEventListener('DOMContentLoaded', () => {
    const racine = document.documentElement;
    const rail   = document.getElementById('sidebar');
    const bouton = document.getElementById('side-reduire');
    if (!rail || !bouton) return;
    // ⚠️ Réduit ET large : la classe vient d'un réglage mémorisé dans le
    // navigateur, qui reste posé quand la fenêtre passe sous 800px. Le rail y
    // devient un tiroir, que le CSS n'affiche jamais réduit — sans la seconde
    // condition, le clic sur un module qui a des pages ouvrait un panneau
    // invisible au lieu de naviguer : « les liens du menu ne marchent pas
    // toujours » sur téléphone, selon ce qu'on avait fait sur l'ordinateur.
    const large = matchMedia('(min-width: 801px)');
    const estReduit = () => racine.classList.contains('rail-reduit') && large.matches;

    // Le bouton dit ce qu'il FERA, pas l'état où l'on est : c'est ce qu'on lit
    // dans une infobulle avant de cliquer.
    const direLEtat = () => {
        const mot = estReduit() ? 'Déplier le rail' : 'Réduire le rail';
        bouton.setAttribute('aria-expanded', estReduit() ? 'false' : 'true');
        bouton.title = mot;
        bouton.setAttribute('aria-label', mot);
    };
    const poser = reduit => {
        racine.classList.toggle('rail-reduit', reduit);
        // Les panneaux n'existent qu'en rail réduit : déplier le rail laisse
        // sinon une épingle posée sur un volet qui ne la montre plus, et qui
        // ressortirait au repli suivant.
        document.querySelectorAll('.side-nav .nav-volet').forEach(v => {
            v.classList.remove('flyout-on', 'flyout-pin');
        });
        try { localStorage.setItem(LASSO_RAIL_CLE, reduit ? '1' : '0'); } catch (e) {}
        direLEtat();
    };
    direLEtat();
    bouton.addEventListener('click', () => poser(!estReduit()));

    // LE PANNEAU D'UN MODULE, en rail réduit. Il sort du rail, donc sa position
    // verticale ne peut pas être écrite en CSS : elle se calcule à l'entrée du
    // curseur, depuis la place du volet survolé. Le panneau est un ENFANT du
    // volet (assets/css/, .nav-flyout) — c'est ce qui fait que le survol
    // reste vrai quand le curseur passe du rail au panneau.
    //
    // La SORTIE est retardée (délai de grâce) : on vise rarement droit, et un
    // panneau qui se ferme dès que le curseur mord d'un pixel hors du volet est
    // un panneau qu'on n'atteint pas. Le délai est annulé si l'on revient —
    // entrer dans le panneau, qui est un descendant du volet, redéclenche son
    // « mouseenter ». La bordure gauche transparente du panneau (assets/css/) fait
    // le reste : elle couvre le retrait de .side-nav, là où il n'y avait ni
    // volet ni panneau sous le curseur.
    //
    // DEUX états, et il en faut deux : « flyout-on » suit le curseur, et
    // « flyout-pin » reste quand on a CLIQUÉ la vignette. Sans l'épingle, le
    // panneau ouvert au clic se refermait dès que la souris s'en allait — or
    // au doigt il n'y a pas de survol du tout, et c'est le seul moyen
    // d'atteindre les pages d'un module en rail réduit.
    // ⚠️ Ctrl/Cmd/Maj/Alt + clic appartient au NAVIGATEUR : nouvel onglet,
    // nouvelle fenêtre, téléchargement. Les deux gestes ci-dessous détournent
    // le clic d'un lien du rail ; sans ce filtre ils avalaient aussi ceux-là,
    // et « ouvrir dans un nouvel onglet » ne marchait plus sur un module ni
    // sur un onglet qui se déplie — en contradiction avec leurs propres
    // commentaires, qui promettent que le lien reste un lien.
    const clicOrdinaire = ev => !(ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey);

    let fermeture = null;
    // Le placeur de chaque volet, retenu pour pouvoir le rejouer d'ailleurs :
    // déplier des sous-pages fait grandir le panneau, qui peut alors passer
    // sous le bord bas de la fenêtre — il faut le remonter.
    const placeurs = new WeakMap();
    const fermerPanneaux = sauf => {
        document.querySelectorAll('.side-nav .nav-volet').forEach(v => {
            if (v !== sauf) { v.classList.remove('flyout-on', 'flyout-pin'); }
        });
    };
    document.querySelectorAll('.side-nav .nav-volet').forEach(volet => {
        const panneau = volet.querySelector('.nav-flyout');
        if (!panneau) return;
        // $supplement : ce que le panneau VA gagner ou perdre en hauteur, quand
        // on le replace avant que l'animation ne l'ait changé. Sans lui, on ne
        // peut replacer qu'APRÈS coup : le panneau grandit d'abord vers le bas,
        // dépasse, puis remonte — deux mouvements à la suite là où il n'y a
        // qu'un geste. Avec lui, la remontée part en même temps que le
        // dépliage et dure autant (transition sur top, assets/css/).
        const placer = (supplement = 0) => {
            clearTimeout(fermeture);
            if (!estReduit()) return;
            // Un seul panneau ouvert : pendant le délai de grâce, celui du
            // module qu'on vient de quitter recouvrirait le nouveau.
            // ⚠️ Déjà ouvert ou pas : c'est ce qui décide si le replacement
            // GLISSE ou non. Déplier un onglet grandit le panneau, qui doit
            // alors remonter pour tenir à l'écran — posé sec, ce top-là sautait
            // juste après l'animation du dépliage, et c'est le saut qu'on
            // voyait en bas de fenêtre. À la PREMIÈRE ouverture en revanche, il
            // n'y a rien à glisser : le panneau n'était nulle part, et une
            // transition le ferait venir d'une position arbitraire.
            const dejaOuvert = volet.classList.contains('flyout-on');
            fermerPanneaux(volet);
            volet.classList.add('flyout-on');  // affiché AVANT la mesure : caché, il n'a pas de hauteur
            if (!dejaOuvert) { panneau.style.transition = 'none'; }
            const hautRail = rail.getBoundingClientRect().top;
            const haut = volet.getBoundingClientRect().top - hautRail;
            // Remonté quand il n'y a plus la place en dessous : les derniers
            // modules de la colonne ouvraient leur panneau sous le bord bas.
            const max = window.innerHeight - (panneau.offsetHeight + supplement) - 12 - hautRail;
            panneau.style.top = Math.max(0, Math.min(haut, max)) + 'px';
            if (!dejaOuvert) {
                void panneau.offsetHeight;      // la position prend effet sans transition…
                panneau.style.transition = '';  // …puis on rend la main à la feuille de style
            }
        };
        const fermerPlusTard = () => {
            clearTimeout(fermeture);
            // L'épingle ne tombe pas avec le curseur : elle se retire au clic
            // suivant, ici ou ailleurs.
            fermeture = setTimeout(() => volet.classList.remove('flyout-on'), 320);
        };
        placeurs.set(volet, placer);
        // ⚠️ Enveloppé, et non `addEventListener('mouseenter', placer)` : un
        // écouteur reçoit l'ÉVÉNEMENT en premier argument, qui prenait alors
        // la place de « supplement ». La hauteur devenait NaN, le top était
        // ignoré, et au survol le panneau retombait sous la vignette — alors
        // qu'au clic, qui appelle placer() sans argument, il était juste.
        volet.addEventListener('mouseenter', () => placer());
        volet.addEventListener('focusin', () => placer());
        volet.addEventListener('mouseleave', fermerPlusTard);
        volet.addEventListener('focusout', fermerPlusTard);

        // CLIQUER LA VIGNETTE D'UN MODULE QUI SE DÉPLIE NE NAVIGUE PAS : elle
        // ouvre ses pages. En rail large, la ligne du module mène à sa
        // première page et le volet déplié montre les autres — le clic a donc
        // un sens. En rail réduit il n'y a plus de volet déplié : ce clic
        // emmenait sur une page qu'on n'avait pas demandée (le Plan comptable
        // pour la Comptabilité), et les quatre autres restaient hors
        // d'atteinte sans survol. Un module d'un seul écran, lui, n'a rien à
        // déplier : son lien reste un lien.
        const lien  = volet.querySelector('.nav-mod');
        const pages = volet.querySelector('.nav-pages');
        if (!lien || !pages) return;
        lien.addEventListener('click', ev => {
            if (!estReduit() || !clicOrdinaire(ev)) return;
            ev.preventDefault();
            const dejaOuvert = volet.classList.contains('flyout-pin');
            fermerPanneaux(null);
            if (!dejaOuvert) {
                placer();
                volet.classList.add('flyout-pin');
            }
        });
    });

    // UN ONGLET QUI PORTE DES SOUS-PAGES SE DÉPLIE, il ne navigue pas. Son
    // href mène à sa première sous-page — « Plan comptable » à « Produits et
    // charges », « Application » aux « Mises à jour » — et cliquer le nom d'un
    // GROUPE pour atterrir sur un de ses membres, choisi par le code, n'est
    // pas ce qu'on a demandé. Le lien reste un lien (ouvrir dans un onglet,
    // copier, fonctionner sans script), c'est le clic ordinaire qu'on
    // détourne. Vaut dans les deux rails : le panneau du rail réduit contient
    // les mêmes .nav-page.
    document.querySelectorAll('.side-nav .nav-page').forEach(lien => {
        const sous = lien.nextElementSibling;
        if (!sous || !sous.classList.contains('nav-sous')) return;
        lien.addEventListener('click', ev => {
            if (!clicOrdinaire(ev)) return;
            ev.preventDefault();
            // Sans effet visible quand la page est .on ou .deplie : ses
            // sous-pages sont déjà là, et les replier cacherait celle qu'on
            // est en train de lire (assets/css/).
            // Sans effet visible quand la page est .on ou .deplie : ses
            // sous-pages sont déjà là, et les replier cacherait celle qu'on
            // est en train de lire (assets/css/).
            const plier = lien.classList.contains('sous-ouvert');
            // ⚠️ Replacer et faire défiler APRÈS que le dépliage soit fini, pas
            // pendant : mesurée tout de suite, la boîte fait encore zéro, le
            // défilement ne trouve rien à montrer — puis la hauteur arrive et
            // tout se décale sous les yeux. En bas du rail, l'onglet qu'on
            // venait d'ouvrir remontait d'un coup une fois l'animation finie.
            // En rail réduit, le panneau va changer de hauteur : on le replace
            // TOUT DE SUITE, en lui disant de combien, pour que sa remontée et
            // le dépliage ne fassent qu'un seul mouvement. (Sa liste, elle, est
            // bornée et défile — voir .nav-flyout .nav-pages dans assets/css/.)
            const placerVolet = placeurs.get(lien.closest('.nav-volet'));
            if (placerVolet) {
                const h = sous.getBoundingClientRect().height;
                placerVolet(plier ? -h : sous.scrollHeight - h);
            }
            const apresDepliage = () => {
                // Et une fois arrivé, on revérifie : la hauteur est désormais
                // réelle, la valeur tombe juste et rien ne bouge — c'est un
                // filet, pas un second placement.
                if (placerVolet) placerVolet();
                if (plier) return;                 // rien à montrer de ce qui se referme
                // Ce qu'on vient de déplier doit se voir. Le rail large défile
                // (.side-nav), le panneau du rail réduit aussi — déplier le
                // dernier onglet d'un module posait ses sous-pages sous le bord
                // bas, sans rien dire.
                // ⚠️ En GLISSANT, pas d'un coup : le dépliage vient de s'animer,
                // un défilement sec juste derrière annule ce qu'on gagnait à
                // l'animer — c'est le saut qu'on voyait en bas de fenêtre. Le
                // réglage système du mouvement réduit est respecté, comme pour
                // les animations de la feuille de style.
                // Le DERNIER LIEN, pas le dernier enfant : celui-ci est la
                // boîte intérieure, plus haute que la zone visible, et viser
                // une boîte plus grande qu'elle ne dit plus où s'arrêter.
                const liens = sous.querySelectorAll('.nav-sous-page');
                liens[liens.length - 1]?.scrollIntoView({
                    block: 'nearest',
                    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                });
            };
            lassoPlierAnime(sous, plier, () => lien.classList.toggle('sous-ouvert'), apresDepliage);
        });
    });

    // Refermer une épingle : un clic hors du rail, ou Échap. Un clic DANS le
    // panneau n'y touche pas — c'est un lien, la page change d'elle-même.
    document.addEventListener('click', ev => {
        if (!ev.target.closest('.side-nav .nav-volet')) { fermerPanneaux(null); }
    });
    document.addEventListener('keydown', ev => {
        if (ev.key === 'Escape') { fermerPanneaux(null); }
    });

    // La loupe du rail réduit ne cherche pas : elle rouvre le rail et donne le
    // curseur au champ. C'est le même bouton de soumission qu'en rail large —
    // sans ce détournement, le clic partait chercher une chaîne vide.
    const loupe = document.querySelector('.side-recherche .search-go');
    if (loupe) {
        loupe.addEventListener('click', ev => {
            if (!estReduit()) return;
            ev.preventDefault();
            poser(false);
            const champ = document.getElementById('recherche-rail');
            if (champ) champ.focus();
        });
    }
});

// Bandeau « X ligne(s) modifiée(s) — Annuler » affiché après une modification
// groupée (voir bulk_undo_memoriser()/bulk_undo_appliquer() dans lib/helpers.php,
// inséré par views/_bulk_undo_flash.php). Le bandeau se masque après 10 s, mais
// Ctrl-Z/Cmd+Z reste actif au-delà (jusqu'à l'expiration côté serveur, 5 min,
// ou tant que la page n'a pas été rechargée) : l'utilisateur ne devrait pas
// perdre la possibilité d'annuler juste parce qu'il a mis quelques secondes à
// réagir. Ce script est chargé dans <head>, avant que le bandeau n'existe
// dans le DOM : on attend le chargement de la page avant de le chercher.
window.addEventListener('DOMContentLoaded', () => {
    const flash = document.getElementById('bulk-undo-flash');
    if (!flash) return;
    setTimeout(() => { flash.hidden = true; }, 10000);
    document.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
            e.preventDefault();
            flash.querySelector('form').requestSubmit();
        }
    });
});

// (Ici vivait le ramène-en-vue de l'onglet actif des bandes .module-tabs /
// .param-subtabs, qui défilaient horizontalement sur téléphone. Ces rangées
// ne s'affichent plus à aucune largeur — le rail, tiroir compris, porte toute
// la navigation : voir .module-tabs dans assets/css/.)

// Positionne un panneau flottant (position:fixed) sous un élément d'ancrage,
// aligné à gauche puis clampé pour ne jamais déborder le bord droit du
// viewport. Partagé par .filters-more-body et .col-filter-menu ci-dessous —
// les deux résolvent le même problème (voir leurs commentaires respectifs :
// un ancêtre overflow:auto/hidden rogne un position:absolute, position:fixed
// y échappe) et avaient été écrits séparément à l'origine ; seul
// .col-filter-menu clampait contre le bord droit, .filters-more-body pouvait
// déborder hors écran sur un viewport étroit. offsetWidth n'est connu
// qu'après que le panneau soit affiché (display:flex) ET positionné — lu
// dans un requestAnimationFrame (après le prochain rendu), pas
// immédiatement, pour ne pas forcer un reflow synchrone juste après avoir
// écrit top/left.
// $auDessusSiBesoin : le panneau bascule AU-DESSUS de son ancre quand il ne
// tient pas en dessous — un menu ouvert sur la dernière ligne d'un tableau
// s'ouvrait sous le bas de la fenêtre, et son contenu restait invisible. Réservé
// aux menus de colonne : .filters-more, lui, réserve explicitement sa place en
// dessous (margin-bottom sur la toolbar), le faire remonter décollerait le
// panneau de l'espace qu'il vient de se ménager.
// $alignerDroite : le panneau cale son bord DROIT sur celui de son ancre, au
// lieu du gauche. C'est ce que fait .menu-deroulant-panneau en position
// absolue (right: 0) — un bouton de menu est d'ordinaire en bout de ligne, et
// un panneau qui partirait vers la droite sortirait du cadre. Le passage en
// position:fixed doit donc le refaire à la main : en absolu c'était « right »
// qui l'ancrait, en fixe c'est « left » qu'on calcule.
function positionnerPanneauFlottant(anchorRect, panel, offsetTop, auDessusSiBesoin, alignerDroite) {
    panel.style.left = (alignerDroite ? anchorRect.right - panel.offsetWidth : anchorRect.left) + 'px';
    let top = anchorRect.bottom + offsetTop;
    if (auDessusSiBesoin) {
        // Hauteur lue TOUT DE SUITE, contrairement à la largeur plus bas : le
        // panneau est déjà affiché (details[open]) au moment où l'on arrive ici,
        // et de quel côté il s'ouvre décide s'il est lisible ou hors de l'écran.
        // Une lecture différée au prochain rendu le ferait sauter sous les yeux,
        // et ne se ferait pas du tout dans un onglet que le navigateur ne dessine
        // pas. Le reflow que cela coûte est payé une fois par ouverture.
        const hauteur = panel.offsetHeight;
        const dessous = window.innerHeight - anchorRect.bottom - offsetTop - 8;
        const dessus = anchorRect.top - offsetTop - 8;
        // On ne remonte que si ça tient mieux en haut : sur une fenêtre trop
        // courte des deux côtés, autant garder le sens habituel.
        if (hauteur > dessous && dessus > dessous) {
            top = Math.max(8, anchorRect.top - offsetTop - hauteur);
        }
    }
    panel.style.top = top + 'px';
    // La largeur, elle, n'est connue qu'une fois le panneau positionné : lue au
    // prochain rendu, pour ne pas forcer un second reflow synchrone.
    requestAnimationFrame(() => {
        const largeur = panel.offsetWidth;
        const maxLeft = window.innerWidth - largeur - 8;
        const voulu = alignerDroite ? anchorRect.right - largeur : anchorRect.left;
        panel.style.left = Math.max(8, Math.min(voulu, maxLeft)) + 'px';
    });
}

// Filtres secondaires (.filters-more, ex. ?p=structures : Jauge/Mois du
// lieu) : .filters-more-body en position:fixed (voir assets/css/ pour le
// pourquoi du fixed plutôt qu'absolute — un absolute, même ancré plus haut
// dans l'arbre, faisait grandir la largeur intrinsèque de .filters et
// provoquait un retour à la ligne de .toolbar qui décalait .head-actions).
// Ancré sur .toolbar entier (pas juste le bouton) pour ouvrir sous toute la
// barre, aligné à gauche. Un position:fixed flotte par-dessus le contenu
// suivant par nature (aucun effet dans le flux) — on réserve donc
// explicitement la place en dessous (margin-bottom, hauteur réelle mesurée)
// pour que le tableau descende au lieu d'être recouvert. Posé sur .toolbar
// et non sur .filters : .toolbar a align-items:flex-end, et grandir
// .filters lui-même (un de ses flex-items) décale .head-actions vers le bas
// avec lui — déjà constaté avec l'ancienne réserve, qui plus est en
// position:absolute (voir commit précédent) ; .toolbar n'a pas ce problème,
// rien au-dessus n'aligne ses propres enfants sur sa taille. Recalculé à
// l'ouverture et au resize (largeur d'écran changeante, donc hauteur du
// panneau aussi) — resize coalescé en requestAnimationFrame (rAfEnCours) :
// sans ça, glisser le bord de la fenêtre pouvait redéclencher le
// repositionnement (et son offsetHeight, cf. positionner() ci-dessous) des
// dizaines de fois par seconde.
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.filters-more').forEach(details => {
        // Le panneau « Filtres » des listes en cartes (.filtres-mobile) n'a rien
        // à faire ici : son conteneur .filtres-mobile-panneau est en
        // position:absolute DANS la toolbar, il se place donc tout seul et
        // flotte par-dessus la liste, fond plein, par choix (assets/css/).
        // Lui réserver de la place en dessous décalait la liste — et les deux
        // volets de la vue ?vue=duo — d'une hauteur en plus, qui n'était même
        // pas la bonne : querySelector ne voit que la PREMIÈRE moitié du
        // panneau, pas le panneau entier.
        if (details.classList.contains('filtres-mobile')) return;
        const body = details.querySelector('.filters-more-body');
        const toolbar = details.closest('.toolbar');
        if (!body || !toolbar) return;
        const positionner = () => {
            if (!details.open) { toolbar.style.removeProperty('margin-bottom'); return; }
            // Toutes les lectures (rect, offsetHeight) AVANT toute écriture de
            // style : offsetHeight ne dépend pas de top/left (position:fixed),
            // donc rien n'empêche de le lire en premier — l'inverse forcerait
            // un reflow synchrone (écrire top/left puis relire une taille).
            const r = toolbar.getBoundingClientRect();
            const hauteurPanneau = body.offsetHeight;
            // Aligné sur le bord du CONTENU de la barre, pas sur sa boîte : la
            // barre porte le padding horizontal de la page (--content-pad), si
            // bien qu'un ancrage sur rect.left posait le panneau ~41px plus à
            // gauche que le champ de recherche et le tableau — collé au rail.
            const padGauche = parseFloat(getComputedStyle(toolbar).paddingLeft) || 0;
            positionnerPanneauFlottant({ left: r.left + padGauche, bottom: r.bottom }, body, 12);
            toolbar.style.marginBottom = (hauteurPanneau + 12 + 22) + 'px';
        };
        details.addEventListener('toggle', positionner);
        let rAfEnCours = false;
        window.addEventListener('resize', () => {
            if (!details.open || rAfEnCours) return;
            rAfEnCours = true;
            requestAnimationFrame(() => { rAfEnCours = false; positionner(); });
        });
        if (details.open) positionner();
    });
});

// Menus déroulants bâtis sur <details> : le filtre d'une colonne (.col-filter,
// ex. « Paiement » sur ?p=fiches) et le menu de l'application
// (.menu-deroulant, menu_deroulant_html()). Un <details> natif ne se referme
// pas au clic dehors — il reste ouvert tant qu'on ne reclique pas sur son
// <summary> —, or c'est ce qu'on attend d'un menu. Un seul écouteur global les
// couvre tous : il ferme tout menu ouvert dont le clic n'a pas eu lieu à
// l'intérieur. Un nouveau menu n'a qu'à s'ajouter à ce sélecteur.
const LASSO_MENUS = '.col-filter[open], .menu-deroulant[open], .dash-reglages[open]';
document.addEventListener('click', e => {
    document.querySelectorAll(LASSO_MENUS).forEach(details => {
        if (!details.contains(e.target)) { details.open = false; }
    });
});

// Des menus PARTAGÉS, rendus une fois par page dans un <template> et posés à
// la demande : la colonne « Pièce » de ?p=compta_ecritures, où chaque ligne ne
// porte que des liens (data-pieces-menu="<id du gabarit>") au lieu des menus
// complets — 1,5 Ko de moins par écriture. Au clic, le lien est remplacé par
// une copie du menu, l'écriture (data-ecriture) substituée dans ses adresses
// et ses champs, puis ouvert. Sans script, le lien mène où il dit.
// Le menu du trombone (pièces libres) ne garde que les pièces du sens de
// l'écriture, les plus proches en montant puis en date, dix au plus.
// ⚠️ Déclaré APRÈS l'écouteur ci-dessus, et ce n'est pas un hasard : celui-là
// ferme tout menu ouvert dont le clic n'a pas eu lieu à l'intérieur. Passé
// après nous, il refermerait aussitôt le menu qu'on vient d'ouvrir — le clic
// a eu lieu sur le lien, qui n'est plus dans le document.
document.addEventListener('click', e => {
    const lien = e.target.closest('a[data-pieces-menu]');
    const tpl = lien && document.getElementById(lien.dataset.piecesMenu);
    if (!lien || !tpl || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) { return; }
    const id = lien.dataset.ecriture;
    const menu = tpl.content.firstElementChild?.cloneNode(true);
    if (!id || !menu) { return; }
    e.preventDefault();
    menu.querySelectorAll('a[href*="__ECRITURE__"]').forEach(a => {
        a.setAttribute('href', a.getAttribute('href').replace('__ECRITURE__', encodeURIComponent(id)));
    });
    menu.querySelectorAll('input[value="__ECRITURE__"]').forEach(i => { i.value = id; });
    const choix = [...menu.querySelectorAll('button[data-montant]')];
    if (choix.length) {
        const montant = parseFloat(lien.dataset.montant) || 0;
        const jour = d => (d ? Date.parse(d) / 864e5 : NaN);
        const ref = jour(lien.dataset.date);
        // Une pièce en devise sans équivalent CHF (0) n'a pas de montant à
        // comparer : elle passe après celles qui en ont un, par date.
        const ecart = b => {
            const m = parseFloat(b.dataset.montant) || 0;
            return m === 0 ? Infinity : Math.abs(m - montant);
        };
        const distance = b => {
            const d = Math.abs(jour(b.dataset.date) - ref);
            return Number.isNaN(d) ? Infinity : d;
        };
        const gardes = choix
            .filter(b => (b.dataset.negatif === '1') === (montant < 0))
            .sort((a, b) => (ecart(a) - ecart(b)) || (distance(a) - distance(b)));
        choix.forEach(b => b.remove());
        const form = menu.querySelector('form');
        gardes.forEach(b => form.appendChild(b));
        menu.querySelector('.pieces-lier-vide').hidden = gardes.length > 0;
        // « Somme exacte », cochée d'office : au centime près, le montant CHF.
        const exacte = menu.querySelector('.pieces-lier-exact input');
        const filtrer = () => {
            let n = 0;
            gardes.forEach(b => { b.hidden = exacte.checked && ecart(b) >= 0.005; n += b.hidden ? 0 : 1; });
            menu.querySelector('.pieces-lier-vide-exact').hidden = !gardes.length || n > 0;
        };
        exacte?.addEventListener('change', filtrer);
        if (exacte) { filtrer(); }
    }
    lien.replaceWith(menu);
    menu.open = true;
    menu.querySelector('summary')?.focus();
});
// Repositionne le menu en position:fixed à l'ouverture, calculée depuis le
// bouton entonnoir : .table-scroll a overflow-x:auto, ce qui force
// implicitement overflow-y à auto (un navigateur ne peut pas laisser une
// direction "visible" et l'autre non) et rogne donc le menu — en
// position:absolute, il reste un descendant clippé par ce conteneur — dès
// qu'il dépasse le bas du tableau, surtout visible sur un tableau court (peu
// de lignes). position:fixed échappe à ce clip. Recalculé à chaque
// ouverture ; clampage droit délégué à positionnerPanneauFlottant()
// ci-dessus. 'toggle' ne bubble pas, d'où l'écoute en phase de capture sur
// document plutôt qu'un simple 'click'.
// Même traitement pour les deux familles de menu : l'entonnoir d'une colonne et
// le menu déroulant de menu_deroulant_html(), qui vit lui aussi dans une ligne
// de tableau (« Synchroniser », ?p=projets) et s'y ferait rogner autant.
// Hors d'un conteneur qui rogne, position:fixed donne le même résultat qu'absolu
// — le panneau reste collé sous son bouton, recalculé à chaque ouverture.
const LASSO_MENUS_FLOTTANTS = [
    ['col-filter', '.col-filter-menu', '.col-filter-btn'],
    ['menu-deroulant', '.menu-deroulant-panneau', 'summary'],
];
// Y a-t-il, au-dessus de cet élément, un conteneur qui rognerait un panneau en
// position absolue ? C'est ce qui décide de passer en fixe — et seulement
// alors : un panneau fixe ne suit plus la page quand on la fait défiler, prix
// qu'on ne paie que là où l'absolu ne marche pas.
function lassoAncetreQuiRogne(el) {
    for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
        const o = getComputedStyle(n);
        if (o.overflowX !== 'visible' || o.overflowY !== 'visible') { return true; }
    }
    return false;
}
document.addEventListener('toggle', e => {
    const details = e.target;
    if (!(details instanceof HTMLElement) || !details.open) { return; }
    const famille = LASSO_MENUS_FLOTTANTS.find(([classe]) => details.classList.contains(classe));
    if (!famille) { return; }
    const menu = details.querySelector(famille[1]);
    const btn = details.querySelector(famille[2]);
    if (!menu || !btn) { return; }
    if (!lassoAncetreQuiRogne(details)) {
        // Rien ne rogne : l'ancrage du CSS suffit, et il suit la page.
        menu.style.position = menu.style.top = menu.style.left = menu.style.right = '';
        return;
    }
    menu.style.position = 'fixed';
    // « right » posé par le CSS (ancrage en position absolue) doit être levé :
    // avec un « left » calculé, le panneau serait étiré entre les deux.
    menu.style.right = 'auto';
    positionnerPanneauFlottant(
        btn.getBoundingClientRect(), menu, 4, true,
        details.classList.contains('menu-deroulant')
            && !details.classList.contains('menu-deroulant-gauche')
    );
}, true);
// Cases à cocher du filtre : la sélection ne part que sur clic explicite du
// bouton "Appliquer" (bouton submit du formulaire, voir views/fiches.php) —
// pas à chaque case cochée, ni à la fermeture du panneau, pour laisser le
// temps de cocher plusieurs valeurs sans déclencher un aller-retour serveur
// prématuré. Case "Tout" (data-check-tout) en tête de liste : coche/décoche
// toutes les autres en bloc, sans soumettre elle-même. DOMContentLoaded
// requis ici (contrairement à l'écouteur de clic ci-dessus, qui interroge le
// DOM au moment du clic) : ce script est chargé dans <head>, avant que
// .col-filter n'existe dans le DOM — attacher les écouteurs immédiatement ne
// trouverait aucun élément.
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.col-filter [data-check-tout]').forEach(tout => {
        tout.addEventListener('change', () => {
            // Portée : le panneau lui-même, pas le formulaire. Un menu de ce
            // type peut vivre DANS un formulaire (choix_coches_html() : projets
            // d'une prise de contact) — viser le <form> cocherait alors toutes
            // les autres cases de la page.
            tout.closest('.col-filter').querySelectorAll('input[type="checkbox"]:not([data-check-tout])').forEach(cb => { cb.checked = tout.checked; });
        });
    });
});

// Cadres lecture/édition (?p=evenement : Informations/Organisation/
// Localisation ; ?p=structure : Catégorie/Type/Connu via/Coordonnées/Site
// web/Remarques…) : un seul script générique, partagé entre ces vues — le
// bouton crayon révèle .card-edit et masque .card-disp, jamais l'inverse
// tant qu'on ne recharge pas la page (« Annuler » est un simple lien vers la
// page elle-même). Le crayon est remplacé par les boutons enregistrer/
// annuler, au même endroit — tous trois vivent dans le même conteneur
// .head-actions, juste à côté du crayon (voir aussi .card-actions-overlay
// dans assets/css/ pour les cadres sans ligne d'en-tête propre).
//
// « Annuler » referme sur place, sans recharger : le formulaire reprend les
// valeurs que le serveur avait rendues (form.reset(), qui restaure l'état
// INITIAL du document, pas un état vide), et la carte revient en lecture. Un
// aller-retour complet pour abandonner une saisie faisait clignoter toute la
// page, perdait la position de défilement et rouvrait les autres cartes dans
// leur état par défaut.
window.addEventListener('DOMContentLoaded', () => {
    const basculer = (btn, edition) => {
        const card = btn.closest('.card-editable');
        const actions = btn.closest('.head-actions');
        if (!card || !actions) return;
        const form = card.querySelector('.card-edit');
        // .card-edit n'est PAS toujours le <form> : sur la fiche d'une structure,
        // c'est un <div> À L'INTÉRIEUR du formulaire de la carte. On remet donc
        // à zéro le ou les formulaires auxquels ses champs appartiennent —
        // element.form les donne, y compris pour un champ rattaché par form=.
        if (!edition && form) {
            const formulaires = new Set();
            if (form instanceof HTMLFormElement) formulaires.add(form);
            form.querySelectorAll('input, select, textarea').forEach(ch => {
                if (ch.form) formulaires.add(ch.form);
            });
            formulaires.forEach(f => f.reset());
        }
        card.querySelector('.card-disp').hidden = edition;
        if (form) form.hidden = !edition;
        actions.querySelector('.card-edit-btn').hidden = edition;
        actions.querySelector('.card-save-btn').hidden = !edition;
        actions.querySelector('.card-cancel-btn').hidden = !edition;
    };
    document.querySelectorAll('.card-edit-btn').forEach(btn => {
        btn.addEventListener('click', () => basculer(btn, true));
    });
    document.querySelectorAll('.card-cancel-btn').forEach(btn => {
        btn.addEventListener('click', () => basculer(btn, false));
    });
});

// EN-TÊTE DE PAGE, lecture / édition (?p=structure : le nom ; ?p=evenement :
// la suppression). Même idée que les cadres ci-dessus, à l'échelle de la barre
// d'actions d'une page : le crayon révèle ce que l'édition ajoute et efface ce
// qui n'a plus lieu d'être — « Contacter », « Feuille de route ». Il cède sa
// place à la croix, exactement (docs/UI.md § 1).
//
// Générique plutôt que réécrit par page : c'était le même script recopié, et
// docs/UI.md § 2 interdit un mécanisme d'édition de plus.
//
//   .entete-editable    le conteneur (en général .page-head)
//   .entete-edit-btn    le crayon — data-focus="<sélecteur>" pour placer le
//                       curseur à l'ouverture
//   .entete-annuler-btn la croix ; elle remet les formulaires de la zone
//                       dans leur état d'origine
//   .entete-lecture     visible en lecture seulement
//   .entete-edition     visible en édition seulement (hidden dans le balisage,
//                       pour que rien ne clignote au chargement)
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.entete-editable').forEach(zone => {
        const crayon = zone.querySelector('.entete-edit-btn');
        const annuler = zone.querySelector('.entete-annuler-btn');
        if (!crayon) return;
        const bascule = (edition) => {
            zone.querySelectorAll('.entete-lecture').forEach(el => { el.hidden = edition; });
            zone.querySelectorAll('.entete-edition').forEach(el => { el.hidden = !edition; });
            crayon.hidden = edition;
        };
        crayon.addEventListener('click', () => {
            bascule(true);
            const cible = crayon.dataset.focus ? zone.querySelector(crayon.dataset.focus) : null;
            if (cible) { cible.focus(); cible.select?.(); }
        });
        annuler?.addEventListener('click', () => {
            zone.querySelectorAll('.entete-edition form, form.entete-edition').forEach(f => f.reset?.());
            bascule(false);
        });
    });
});

// Recherche texte adossée au serveur (?q=), pour les listes paginées : filtrer
// seulement les lignes déjà chargées dans le DOM laisserait de côté tout ce qui
// est sur une autre page. La recherche part donc au SERVEUR, et recharge la
// page — d'où le déclenchement explicite.
//
// Explicite, et non plus après un délai depuis la dernière frappe : rechercher
// « Grütli » rechargeait la page en cours de saisie, souvent plusieurs fois, et
// chaque rechargement remettait le curseur en jeu. Une liste courte, elle, filtre
// en direct sans aller-retour (lassoListeClient()) — c'est là que la frappe doit
// répondre à chaque lettre, pas ici.
//
// Les autres paramètres de l'URL (filtres de colonnes, taille de page) sont
// préservés tels quels et la pagination repart en page 1. C'est pourquoi la
// soumission native du formulaire est interceptée plutôt que laissée faire : le
// formulaire ne porte que p/vue/depuis, un envoi natif effacerait tous les
// filtres de colonnes actifs.
function lassoRechercheServeur(input) {
    if (!input) return;
    const aller = () => {
        const params = new URLSearchParams(location.search);
        const q = input.value.trim();
        if (q === '') { params.delete('q'); } else { params.set('q', q); }
        params.set('page', '1');
        location.href = '?' + params.toString();
    };

    // Dans un formulaire, Entrée ET le clic sur la loupe (un bouton submit)
    // passent tous deux par « submit » : un seul écouteur suffit, et rien ne
    // peut naviguer deux fois.
    if (input.form) {
        input.form.addEventListener('submit', e => { e.preventDefault(); aller(); });
        return;
    }
    // Hors formulaire (ex. ?p=employes) : les deux gestes se câblent à la main.
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); aller(); } });
    const loupe = input.parentElement && input.parentElement.querySelector('.search-go');
    if (loupe) loupe.addEventListener('click', aller);
}

// Normalise une chaîne pour une recherche insensible à la casse et aux accents.
function lassoNorm(s) {
    return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

// Liste "petite" (≤ PAGINATION_SEUIL_CLIENT côté serveur, voir lib/helpers.php) :
// pagination + recherche 100% en JS, sans aller-retour serveur — toutes les
// lignes sont déjà dans le DOM. Au-delà du seuil, voir lassoRechercheServeur()
// (recherche) + views/_pagination.php (pagination, LIMIT SQL côté serveur) ;
// en dessous, views/_pagination_client.php fournit le rendu ci-dessous.
// config : { tableSelector, searchInputSelector, searchCountSelector,
// separatorSelector } — tous optionnels sauf tableSelector.
function lassoListeClient(config) {
    const table = document.querySelector(config.tableSelector);
    const pag = document.querySelector('[data-pg-client]');
    if (!table) return;
    const allRows = Array.from(table.querySelectorAll('tbody tr'));
    const rows = config.separatorSelector
        ? allRows.filter(r => !r.matches(config.separatorSelector))
        : allRows;
    const search = config.searchInputSelector ? document.querySelector(config.searchInputSelector) : null;
    const searchCount = config.searchCountSelector ? document.querySelector(config.searchCountSelector) : null;

    let page = 1;
    let taille = (pag && parseInt(pag.dataset.pgTailleDefaut, 10)) || 100;
    let matched = rows;

    function syncSeparators() {
        if (!config.separatorSelector) return;
        let sep = null, sepVisible = false;
        allRows.forEach(r => {
            if (r.matches(config.separatorSelector)) {
                if (sep) sep.style.display = sepVisible ? '' : 'none';
                sep = r; sepVisible = false;
            } else if (r.style.display !== 'none') {
                sepVisible = true;
            }
        });
        if (sep) sep.style.display = sepVisible ? '' : 'none';
    }

    // Mêmes règles que pagination_pages_affichees() (lib/helpers.php, pendant
    // serveur de views/_pagination.php) : 1re/dernière page toujours visibles,
    // page courante ± 1, '…' (chaîne, pas de sens numérique) pour les trous.
    function pagesAffichees(pageCourante, nbPages) {
        if (nbPages <= 7) {
            return Array.from({ length: nbPages }, (_, i) => i + 1);
        }
        const brut = [...new Set([1, 2, pageCourante - 1, pageCourante, pageCourante + 1, nbPages - 1, nbPages])]
            .filter(p => p >= 1 && p <= nbPages)
            .sort((a, b) => a - b);
        const out = [];
        let prec = null;
        brut.forEach(p => {
            if (prec !== null && p - prec > 1) out.push('…');
            out.push(p);
            prec = p;
        });
        return out;
    }

    function render() {
        const total = matched.length;
        const nbPages = Math.max(1, Math.ceil(total / taille));
        page = Math.min(Math.max(page, 1), nbPages);
        const debut = (page - 1) * taille;
        const fin = Math.min(debut + taille, total);
        rows.forEach(r => { r.style.display = 'none'; });
        matched.slice(debut, fin).forEach(r => { r.style.display = ''; });
        syncSeparators();

        if (!pag) return;
        const info = pag.querySelector('[data-pg-info]');
        const numbers = pag.querySelector('[data-pg-numbers]');
        const nav = pag.querySelector('[data-pg-nav]');
        if (total > taille) {
            info.textContent = (total === 0 ? 0 : debut + 1) + '–' + fin + ' sur ' + total;
            numbers.innerHTML = '';
            pagesAffichees(page, nbPages).forEach(p => {
                if (p === '…') {
                    const span = document.createElement('span');
                    span.className = 'pagination-ellipsis';
                    span.textContent = '…';
                    numbers.appendChild(span);
                    return;
                }
                const el = document.createElement(p === page ? 'span' : 'button');
                el.className = 'pagination-page' + (p === page ? ' on' : '');
                el.textContent = p;
                if (p === page) {
                    el.setAttribute('aria-current', 'page');
                } else {
                    el.type = 'button';
                    el.addEventListener('click', () => { page = p; render(); });
                }
                numbers.appendChild(el);
            });
            nav.hidden = false;
            nav.querySelector('[data-pg-prev]').disabled = page <= 1;
            nav.querySelector('[data-pg-next]').disabled = page >= nbPages;
        } else {
            info.textContent = total + (total > 1 ? ' résultats' : ' résultat');
            nav.hidden = true;
        }
    }

    // Le texte sur lequel une ligne est cherchée. Par défaut la ligne entière ;
    // config.matchSelector le restreint à ce qui s'y LIT — une ligne qui porte
    // un formulaire replié (les règles de lettrage, et leurs menus de
    // catégories) contient sinon tout le plan comptable, et répond à n'importe
    // quelle recherche.
    const texteDe = r => lassoNorm(
        config.matchSelector ? (r.querySelector(config.matchSelector)?.textContent || '') : r.textContent
    );

    function filtrer() {
        const q = search ? lassoNorm(search.value.trim()) : '';
        matched = q === '' ? rows : rows.filter(r => texteDe(r).includes(q));
        page = 1;
        if (searchCount) {
            searchCount.textContent = q === '' ? '' : matched.length + ' / ' + rows.length + ' affiché(e)s';
        }
        render();
    }

    if (search) search.addEventListener('input', filtrer);
    if (pag) {
        pag.querySelector('[data-pg-taille]').addEventListener('change', e => {
            taille = parseInt(e.target.value, 10);
            page = 1;
            render();
        });
        pag.querySelector('[data-pg-prev]').addEventListener('click', () => { page--; render(); });
        pag.querySelector('[data-pg-next]').addEventListener('click', () => { page++; render(); });
    }
    filtrer(); // applique tout de suite une valeur de recherche déjà présente (lien profond ?q=...)
}

// Rapprochement bancaire : champ de recherche d'une écriture à lier, partagé
// par la facture (facturation_voir.php) et la fiche de salaire (fiche_view.php).
// Il ne dérive pas de lassoInitCatSearch() : il filtre sur DEUX critères — le
// texte saisi et une case « montant exact » —, affiche un décompte, et reporte
// la date de l'écriture choisie dans le champ de date du paiement. Les deux
// écrans font exactement le même geste, à un signe près (une facture encaisse,
// un salaire décaisse) : un seul code pour les deux.
//
// $wrap : le .cat-search ; opts.hidden / opts.memeMontant / opts.compteur /
// opts.dateCible : éléments ; opts.montant : le montant de référence (positif).
function lassoInitRechercheEcriture(wrap, opts) {
    if (!wrap) { return; }
    const input  = wrap.querySelector('.cat-search-input');
    const list   = wrap.querySelector('.cat-search-list');
    const items  = Array.from(list.querySelectorAll('li'));
    const hidden = opts.hidden;

    function filtrer(q) {
        if (q === undefined) { q = input.value.trim().toLowerCase(); }
        let visibles = 0;
        items.forEach(li => {
            if (li.dataset.val === '') { return; } // « aucune » toujours visible
            const okTexte = !q || li.dataset.recherche.includes(q);
            // Comparaison en valeur absolue : un débit est négatif en base, le
            // montant de référence est toujours donné positif.
            const okMontant = !opts.memeMontant || !opts.memeMontant.checked
                || Math.abs(Math.abs(parseFloat(li.dataset.montant)) - opts.montant) < 0.01;
            li.hidden = !(okTexte && okMontant);
            if (!li.hidden) visibles++;
        });
        if (opts.compteur) {
            opts.compteur.textContent = visibles + ' écriture(s) correspondante(s) sur ' + (items.length - 1) + '.';
        }
    }

    input.addEventListener('focus', () => { input.value = ''; filtrer(''); list.hidden = false; });
    input.addEventListener('input', () => { filtrer(); list.hidden = false; });
    input.addEventListener('blur', () => {
        // Différé : un clic dans la liste déclenche le blur avant le mousedown.
        setTimeout(() => {
            list.hidden = true;
            const cur = items.find(li => li.dataset.val === hidden.value);
            input.value = cur && cur.dataset.val !== '' ? cur.dataset.label : '';
        }, 150);
    });
    items.forEach(li => {
        li.addEventListener('mousedown', e => {
            e.preventDefault();
            hidden.value = li.dataset.val;
            input.value = li.dataset.val !== '' ? li.dataset.label : '';
            if (li.dataset.date && opts.dateCible) { opts.dateCible.value = li.dataset.date; }
            list.hidden = true;
        });
    });
    if (opts.memeMontant) { opts.memeMontant.addEventListener('change', () => filtrer()); }
    // État initial : reflète la case « montant exact » sans tenir compte du
    // libellé déjà présent dans le champ.
    filtrer('');
}

// Dropdown « catégorie/axe cherchable » (texte + valeur cachée + liste
// filtrée au clavier). Couvre les variantes utilisées dans compta_ecritures.php
// (formulaire manuel, barre de modification groupée), compta_regles.php et
// evenement_form.php — chacune avec son propre jeu d'options ci-dessous.
// Le dropdown délégué à ligne unique de compta_ecritures.php (#row-cat-list,
// liste partagée par plusieurs inputs avec positionnement + soumission auto)
// reste volontairement à part : sa forme diffère trop pour un partage sûr.
function lassoInitCatSearch(wrap, opts = {}) {
    const {
        groupsFilter = false,       // masque aussi les en-têtes .cat-search-group/.cat-search-sens sans résultat
        hydrateInitial = false,     // pré-remplit le texte depuis la valeur cachée au chargement (si le HTML ne le fait pas déjà côté serveur)
        showPlaceholderText = false, // au blur/sélection, afficher le texte même pour une option de valeur "" (ex. « — Retirer — »)
        clearHiddenOnInput = false,  // en tapant, vide la valeur cachée (oblige à resélectionner avant de soumettre)
        onSelect = null,             // rappel optionnel(li) après une sélection
    } = opts;

    const input  = wrap.querySelector('.cat-search-input');
    const hidden = wrap.querySelector('.cat-search-val');
    const list   = wrap.querySelector('.cat-search-list');
    // Requêtées à chaque usage (pas une fois pour toutes en constantes) :
    // certains appelants peuplent la liste après coup (ex. options chargées
    // par fetch au premier focus, evenement_form.php) — figer items/groups au
    // moment de l'init les rendrait invisibles au filtre et au clic tant que
    // lassoInitCatSearch() n'est pas rappelée, ce qui provoquait justement le
    // bug « il faut cliquer 2-3 fois » sur les sélecteurs de lieu.
    function items() {
        return Array.from(list.querySelectorAll(groupsFilter ? 'li:not(.cat-search-group):not(.cat-search-sens)' : 'li'));
    }
    function groups() { return groupsFilter ? Array.from(list.querySelectorAll('.cat-search-group')) : []; }
    function sensHdrs() { return groupsFilter ? Array.from(list.querySelectorAll('.cat-search-sens')) : []; }

    if (hydrateInitial) {
        const initItem = items().find(li => li.dataset.val === hidden.value);
        if (initItem) input.value = initItem.textContent;
    }

    function filterGroups() {
        groups().forEach(g => { let s = g.nextElementSibling, v = false; while (s && !s.classList.contains('cat-search-group') && !s.classList.contains('cat-search-sens')) { if (!s.hidden) v = true; s = s.nextElementSibling; } g.hidden = !v; });
        sensHdrs().forEach(h => { let s = h.nextElementSibling, v = false; while (s && !s.classList.contains('cat-search-sens')) { if (!s.hidden) v = true; s = s.nextElementSibling; } h.hidden = !v; });
    }
    function filter(q) {
        const nq = lassoNorm(q);
        items().forEach(li => { li.hidden = nq !== '' && !lassoNorm(li.textContent).includes(nq); });
        if (groupsFilter) filterGroups();
    }
    function textFor(li) {
        return (showPlaceholderText || li.dataset.val !== '') ? li.textContent : '';
    }

    input.addEventListener('focus', () => { filter(input.value); list.hidden = false; });
    input.addEventListener('input', () => {
        filter(input.value); list.hidden = false;
        if (clearHiddenOnInput) hidden.value = '';
    });
    input.addEventListener('blur', () => {
        setTimeout(() => {
            list.hidden = true;
            const cur = items().find(li => li.dataset.val === hidden.value);
            input.value = cur ? textFor(cur) : '';
        }, 150);
    });
    // Délégation sur la liste plutôt qu'un écouteur par <li> : fonctionne
    // aussi pour des options ajoutées après l'initialisation, sans dupliquer
    // d'écouteurs si lassoInitCatSearch() était rappelée.
    list.addEventListener('mousedown', e => {
        const li = e.target.closest('li');
        if (!li || !list.contains(li)) return;
        e.preventDefault();
        hidden.value = li.dataset.val;
        input.value = textFor(li);
        list.hidden = true;
        // Choisir une option lève toujours le message de validité que le
        // formulaire avait posé sur le champ (« choisissez une catégorie »,
        // « choisissez une facture ») : deux appelants le faisaient par
        // onSelect, et c'est vrai pour tous. Sans effet sur un champ qui n'en
        // a jamais eu.
        input.setCustomValidity('');
        if (onSelect) onSelect(li);
    });
}

// « Actifs seulement » : une case qui masque, dans un sélecteur de projets, ceux
// qui ont été mis de côté. Tous sont rendus par le serveur — la case choisit
// seulement ce qu'on en voit, et la décocher les rappelle sans recharger la page.
//
// data-projets-actifs porte le sélecteur du champ concerné ; les projets éteints
// y portent data-projet-inactif. Marche sur une <option> comme sur le <label>
// d'une case à cocher, ce qui couvre les deux formes de sélecteur de projet.
//
// INVARIANTE : ce qui est DÉJÀ choisi ne se masque jamais, même éteint. Sans
// cela, modifier un vieil événement aurait fait disparaître son projet du menu,
// et l'enregistrement l'aurait perdu sans rien dire.
function lassoInitProjetsActifs(racine = document) {
    racine.querySelectorAll('[data-projets-actifs]').forEach(case_ => {
        const cible = document.querySelector(case_.dataset.projetsActifs);
        if (!cible) return;
        const choisi = el => el.tagName === 'OPTION' ? el.selected : !!el.querySelector('input:checked');
        const appliquer = () => {
            cible.querySelectorAll('[data-projet-inactif]').forEach(el => {
                const masquer = case_.checked && !choisi(el);
                el.hidden = masquer;
                if (el.tagName === 'OPTION') el.disabled = masquer;
            });
        };
        case_.addEventListener('change', appliquer);
        appliquer();
    });
}
window.addEventListener('DOMContentLoaded', () => lassoInitProjetsActifs());

// Les champs cherchables qui se branchent SEULS, par leurs attributs. Huit
// écrans recopiaient la même amorce — trouver le wrap, vérifier que la
// fonction existe, l'appeler —, et chacun avait sa variante : var ou const,
// garde ou pas, querySelector ou forEach.
//
// Un champ porteur de data-cat-search est initialisé au chargement, ses options
// lues sur l'élément :
//   data-filtre-groupes    masque les en-têtes de groupe sans résultat
//   data-hydrater          pré-remplit le texte depuis la valeur cachée
//   data-texte-vide        affiche le texte même pour une option de valeur ""
//   data-vider-en-saisie   taper vide la valeur cachée (oblige à resélectionner)
//   data-revele="#id"      montre cet élément quand « __new__ » est choisi —
//                          le « — Nouveau… » de la plupart de ces champs
//
// lassoInitCatSearch() reste appelable à la main : deux champs peuplent leur
// liste par fetch au premier focus et ont besoin de la refermer eux-mêmes.
// L'initialisation est idempotente, pour qu'un fragment inséré après coup
// puisse rappeler cette fonction sans doubler les écouteurs.
function lassoInitCatSearchAuto(racine = document) {
    racine.querySelectorAll('.cat-search[data-cat-search]').forEach(wrap => {
        if (wrap.dataset.catSearchPret) return;
        wrap.dataset.catSearchPret = '1';
        const revele = wrap.dataset.revele ? document.querySelector(wrap.dataset.revele) : null;
        lassoInitCatSearch(wrap, {
            groupsFilter:        'filtreGroupes' in wrap.dataset,
            hydrateInitial:      'hydrater' in wrap.dataset,
            showPlaceholderText: 'texteVide' in wrap.dataset,
            clearHiddenOnInput:  'viderEnSaisie' in wrap.dataset,
            onSelect: revele ? (li => { revele.hidden = li.dataset.val !== '__new__'; }) : null,
        });
    });
}
window.addEventListener('DOMContentLoaded', () => lassoInitCatSearchAuto());


// Entonnoir « Lieu » (filtre_colonne_lieu_html(), lib/helpers.php) : le seul
// filtre dont les valeurs se cherchent au lieu de se parcourir.
//
// Pays, régions et départements sont déjà dans la page ; les villes — plus de
// quinze cents — sont demandées à ?p=structures_lieux au PREMIER clic dans le
// champ, puis ajoutées à la liste. Écrites d'emblée, elles auraient pesé deux
// cents kilo-octets par panneau, et il y en a deux par page (l'en-tête de
// colonne et le panneau mobile).
//
// La frappe ne fait que masquer/montrer des <label> déjà présents : même
// mécanique que les autres panneaux de filtre, et les cases cochées survivent
// donc à la recherche sans rien à mémoriser. Chaque groupe est plafonné —
// « Ville » seul en compte quinze cents — et le dit.
function lassoInitFiltreLieu() {
    const MAX_PAR_GROUPE = 8;
    let villes = null;          // partagé par tous les panneaux de la page
    let enCours = null;

    document.querySelectorAll('.col-filter-lieu').forEach(panneau => {
        const champ = panneau.querySelector('.lieu-recherche');
        const liste = panneau.querySelector('.col-filter-options');
        const aide = panneau.querySelector('.lieu-aide');
        if (!champ || !liste) return;

        const filtrer = () => {
            const q = lassoNorm(champ.value.trim());
            // Compte par groupe : les en-têtes suivent ce qu'ils coiffent, et
            // disparaissent quand il ne reste rien sous eux.
            let entete = null;
            let vus = 0;
            let caches = 0;
            const finirGroupe = () => {
                if (!entete) return;
                const sup = entete.querySelector('.lieu-reste');
                if (sup) sup.remove();
                if (caches > 0) {
                    const n = document.createElement('span');
                    n.className = 'lieu-reste';
                    n.textContent = '+' + caches;
                    n.title = caches + ' autre(s) — précisez la recherche';
                    entete.appendChild(n);
                }
                entete.hidden = vus === 0;
            };
            liste.querySelectorAll('.lieu-groupe, label').forEach(el => {
                if (el.classList.contains('lieu-groupe')) {
                    finirGroupe();
                    entete = el; vus = 0; caches = 0;
                    return;
                }
                // Une case cochée reste toujours visible : c'est le seul endroit
                // d'où l'on peut la décocher.
                const coche = el.querySelector('input').checked;
                const correspond = q === '' || lassoNorm(el.textContent).includes(q);
                if (coche) { el.hidden = false; vus++; return; }
                // Sans recherche, les villes ne s'affichent pas : elles
                // noieraient les 165 autres lignes.
                const villeSansRecherche = q === '' && el.dataset.lieuNiveau === 'ville';
                if (!correspond || villeSansRecherche) { el.hidden = true; return; }
                if (vus >= MAX_PAR_GROUPE) { el.hidden = true; caches++; return; }
                el.hidden = false; vus++;
            });
            finirGroupe();
            if (aide) aide.hidden = q !== '';
        };

        champ.addEventListener('input', filtrer);
        champ.addEventListener('focus', () => {
            if (villes) return;
            if (!enCours) {
                enCours = fetch('?p=structures_lieux', { headers: { 'Accept': 'application/json' } })
                    .then(r => r.json())
                    .catch(() => { enCours = null; return null; });
            }
            enCours.then(v => {
                if (!v) return;
                villes = v;
                document.querySelectorAll('.col-filter-lieu').forEach(p2 => lassoLieuAjouterVilles(p2, villes));
                filtrer();
            });
        });
        filtrer();
    });
}

// Ajoute les villes reçues à un panneau, sous leur propre en-tête, en sautant
// celles qui y sont déjà cochées (elles figurent alors dans « Sélection »).
function lassoLieuAjouterVilles(panneau, villes) {
    const liste = panneau.querySelector('.col-filter-options');
    if (!liste || liste.querySelector('[data-lieu-groupe="ville"]')) return;
    const deja = new Set([...liste.querySelectorAll('input[name="lieu[]"]')].map(i => i.value));
    const entete = document.createElement('div');
    entete.className = 'lieu-groupe';
    entete.dataset.lieuGroupe = 'ville';
    entete.textContent = 'Ville';
    const frag = document.createDocumentFragment();
    frag.appendChild(entete);
    villes.forEach(v => {
        if (deja.has(v.jeton)) return;
        const l = document.createElement('label');
        l.dataset.lieuNiveau = 'ville';
        l.hidden = true;
        l.innerHTML = '<input type="checkbox" name="lieu[]" value="">'
            + '<span class="lieu-nom"></span><span class="lieu-pays"></span><span class="lieu-n"></span>';
        l.querySelector('input').value = v.jeton;
        l.querySelector('.lieu-nom').textContent = v.libelle;
        l.querySelector('.lieu-pays').textContent = v.pays;
        l.querySelector('.lieu-n').textContent = v.n;
        frag.appendChild(l);
    });
    liste.appendChild(frag);
}
window.addEventListener('DOMContentLoaded', lassoInitFiltreLieu);

// Barre d'action groupée d'une liste de structures (views/_structures_bulk_bar.php).
// Deux pages la montrent — ?p=structures et le suivi d'une campagne — et elle s'y
// comporte pareil : d'où cette fonction plutôt qu'un script recopié dans chaque
// vue. Elle ne fait rien si la page n'a pas de barre (droits en lecture seule).
function lassoInitBulkBar() {
    const bulkBar = document.getElementById('bulk-bar');
    if (!bulkBar) return;
    function updateBulkBar() {
        bulkBar.hidden = document.querySelectorAll('.row-check:checked').length === 0;
    }
    const all = document.getElementById('check-all');
    if (!all) return;
    all.addEventListener('change', () => {
        document.querySelectorAll('.row-check').forEach(c => {
            // Ne coche que ce qui est À L'ÉCRAN : les deux listes qui montrent
            // cette barre filtrent côté client, l'une en posant display:none
            // (?p=structures), l'autre l'attribut hidden (le suivi d'une
            // campagne). Cocher « tout » ne doit jamais emporter des lignes que
            // la recherche vient d'écarter.
            const tr = c.closest('tr');
            if (!tr.hidden && tr.style.display !== 'none') c.checked = all.checked;
        });
        updateBulkBar();
    });
    document.querySelectorAll('.row-check').forEach(c => c.addEventListener('change', updateBulkBar));

    const action = document.getElementById('bulk-action');
    const submit = document.getElementById('bulk-submit');
    const fields = document.querySelectorAll('.bulk-field');
    const champ = document.getElementById('bulk-champ');
    const sectionInput = document.getElementById('bulk-section');
    function syncAction() {
        // « Modifier… » délègue le choix au second menu ; les autres actions sont
        // elles-mêmes la section. Une seule valeur part au serveur, dans le champ
        // caché — les deux <select> ne sont que des commandes d'interface.
        const enModification = action.value === 'modifier';
        champ.hidden = !enModification;
        if (!enModification) champ.value = '';
        const section = enModification ? champ.value : action.value;
        sectionInput.value = section;

        fields.forEach(f => { f.hidden = f.dataset.for !== section; });
        submit.disabled = section === '';
        // L'icône et le libellé accessible suivent l'action choisie. On bascule
        // des éléments déjà présents : rien n'est construit en JS, donc aucune
        // icône ne peut manquer au sprite.
        const etat = section === 'delete' ? 'supprimer'
                   : section === 'fusionner' ? 'fusionner' : 'modifier';
        const libelles = { supprimer: 'Supprimer la sélection',
                           fusionner: 'Fusionner la sélection',
                           modifier:  'Modifier la sélection' };
        submit.querySelectorAll('[data-bulk-icone]').forEach(el => {
            el.hidden = el.dataset.bulkIcone !== etat;
        });
        submit.title = libelles[etat];
        submit.setAttribute('aria-label', libelles[etat]);
        submit.classList.toggle('danger', etat === 'supprimer');
    }
    action.addEventListener('change', syncAction);
    champ.addEventListener('change', syncAction);
    syncAction();

    document.getElementById('bulkform').addEventListener('submit', e => {
        const n = document.querySelectorAll('.row-check:checked').length;
        if (sectionInput.value === 'delete' && !confirm('Supprimer ' + n + ' structure(s) ? Cette action est irréversible.')) {
            e.preventDefault();
        } else if (sectionInput.value === 'campagne_retirer'
                   && !confirm('Retirer ' + n + ' structure(s) de la campagne choisie ? Les réponses qui y sont notées seront perdues.')) {
            // Le lien campagne↔structure porte la réponse reçue : le défaire
            // l'efface. L'ajout, lui, ne détruit rien — il ne demande rien.
            e.preventDefault();
        } else if (sectionInput.value === 'fusionner' && n < 2) {
            lassoToast('Sélectionnez au moins deux structures à fusionner.', 'warn');
            e.preventDefault();
        }
    });
}

// Suggestions pour un champ « étiquette » en texte libre (?p=structure,
// ?p=structures — ajout individuel, ajout groupé, ajout par ligne) :
// contrairement à lassoInitCatSearch() (sélection fermée dans une liste),
// une valeur tapée qui ne correspond à aucune suggestion reste valide —
// elle créera une nouvelle étiquette côté serveur (structure_attacher_tag()).
// Remplace un <input list="…"> + <datalist> natif : le rendu de la liste de
// suggestions d'un <datalist> est peu fiable sur mobile (Safari iOS
// notamment ne l'affiche quasiment jamais) — cette version, entièrement
// rendue en JS (mêmes classes .cat-search-input/.cat-search-list que
// lassoInitCatSearch(), même mécanique de filtre), fonctionne partout.
// Boucle sur tous les .tag-search de la page : plusieurs instances à la fois
// sur ?p=structures
// (une par ligne + la barre de modification groupée), idempotent
// (data-tag-suggest-bound) pour pouvoir être rappelée sans dupliquer les
// écouteurs (ex. après l'ajout d'une ligne).
function lassoInitTagSuggest() {
    document.querySelectorAll('.tag-search').forEach(wrap => {
        if (wrap.dataset.tagSuggestBound) return;
        wrap.dataset.tagSuggestBound = '1';
        const input = wrap.querySelector('.cat-search-input');
        const list = wrap.querySelector('.cat-search-list');
        if (!input || !list) return;
        function items() { return Array.from(list.querySelectorAll('li')); }
        function filter(q) {
            const nq = lassoNorm(q);
            items().forEach(li => { li.hidden = nq !== '' && !lassoNorm(li.textContent).includes(nq); });
        }
        // Ouverture vers le HAUT quand il n'y a pas la place en dessous : la
        // barre d'actions groupées est fixée en bas de l'écran, sa liste de
        // suggestions sortait donc entièrement du champ de vision. Mesuré à
        // chaque ouverture plutôt que déduit d'une classe de contexte — une
        // ligne de tableau en bas de page pose exactement le même problème.
        function placer() {
            list.classList.remove('vers-le-haut');
            if (list.getBoundingClientRect().bottom > window.innerHeight - 8) {
                list.classList.add('vers-le-haut');
            }
        }
        const ouvrir = () => { filter(input.value); list.hidden = false; placer(); };
        input.addEventListener('focus', ouvrir);
        input.addEventListener('input', ouvrir);
        input.addEventListener('blur', () => { setTimeout(() => { list.hidden = true; }, 150); });
        // mousedown (pas click) : se déclenche avant le blur de l'input,
        // même raison que lassoInitCatSearch() plus haut.
        list.addEventListener('mousedown', e => {
            const li = e.target.closest('li');
            if (!li || !list.contains(li)) return;
            e.preventDefault();
            input.value = li.textContent;
            list.hidden = true;
            // Événement dédié (pas de rappel JS direct) : le champ groupé de
            // création de structure (plusieurs étiquettes avant tout
            // enregistrement, voir structure_form.php) écoute cet événement
            // pour ajouter la puce immédiatement au clic sur une suggestion,
            // sans que ce composant générique ait besoin de connaître cette
            // mécanique de puces (propre à un seul endroit de l'appli).
            input.dispatchEvent(new Event('tagselected'));
        });
    });
}

// Sélecteur segmenté enregistré à la volée (.seg-picker cliqué en AJAX au lieu
// d'être soumis avec le reste d'un formulaire). Deux usages aujourd'hui : le
// statut d'une structure et la réponse reçue dans une campagne — d'où ce socle
// commun, paramétré par la classe du conteneur, l'attribut qui porte la valeur
// d'un bouton, la route, et les champs à poster avec elle.
//
// `champs` reçoit le conteneur et rend l'objet à envoyer : ce qui identifie la
// ligne (l'id d'une structure, ou le couple campagne+structure) vit dans les
// data-* du conteneur, jamais dans un identifiant global.
// La route répond en JSON { ok, <cleReponse>: valeur } ; les boutons ne sont
// repeints qu'avec la valeur RENVOYÉE, jamais celle cliquée — si le serveur
// refuse, l'écran continue de dire la vérité.
function lassoInitSegToggleAjax(classe, attrValeur, route, champs, cleReponse) {
    const csrfInput = document.querySelector('input[name="csrf"]');
    document.querySelectorAll('.' + classe).forEach(picker => {
        if (picker.dataset.segBound) return;
        picker.dataset.segBound = '1';
        const boutons = picker.querySelectorAll('.seg-btn');
        // UN écouteur par sélecteur, posé sur le conteneur : le suivi d'une
        // campagne en affiche un par ligne, soit trois fois plus d'écouteurs que
        // de lignes si chaque bouton avait le sien.
        picker.addEventListener('click', async e => {
            const btn = e.target.closest('.seg-btn');
            if (!btn || !picker.contains(btn) || !csrfInput || btn.classList.contains('on')) return;
            const fd = new FormData();
            fd.append('csrf', csrfInput.value);
            const donnees = champs(picker);
            Object.keys(donnees).forEach(k => fd.append(k, donnees[k]));
            fd.append(cleReponse, btn.dataset[attrValeur]);
            const data = await fetch(route, { method: 'POST', body: fd })
                .then(r => r.json()).catch(() => null);
            if (!data || !data.ok) return;
            // La valeur qui QUITTE le sélecteur, avant de repeindre : un écran
            // qui totalise ces valeurs (la carte d'une campagne) a besoin des
            // deux bouts du changement pour se mettre à jour sans recharger.
            const avant = [...boutons].find(b => b.classList.contains('on'));
            boutons.forEach(b => {
                const on = b.dataset[attrValeur] === data[cleReponse];
                b.classList.toggle('on', on);
                b.setAttribute('aria-checked', on ? 'true' : 'false');
            });
            picker.dispatchEvent(new CustomEvent('segchange', {
                bubbles: true,
                detail: { avant: avant ? avant.dataset[attrValeur] : null, apres: data[cleReponse] },
            }));
        });
    });
}

// Statut d'une structure (fiche, carte « Statut ») — même style visuel que le
// champ Type de « Informations générales » (icon_picker()/.seg-picker). Voir
// structure_statut_toggle_html(), lib/helpers.php, et route_structure_statut().
function lassoInitStatutToggle() {
    lassoInitSegToggleAjax(
        'statut-toggle', 'statutValeur', '?p=structure_statut',
        picker => ({ id: picker.dataset.statutId }), 'etat'
    );
}

// Réponse reçue d'une structure dans une campagne — le suivi d'une campagne, et
// le cadre « Campagnes » d'une fiche structure. Voir
// campagne_reponse_toggle_html() et route_booking_campagne_reponse_enregistrer().
//
// Branché sur DOMContentLoaded et non par un appel dans la page : sur la fiche
// structure, le script des cadres s'exécute AVANT que le cadre « Campagnes »
// n'existe dans le document, et les sélecteurs n'étaient alors jamais reliés —
// cliquer une réponse n'y faisait rien. L'ordre des blocs cesse ainsi de compter.
function lassoInitReponseToggle() {
    lassoInitSegToggleAjax(
        'reponse-toggle', 'reponseValeur', '?p=booking_campagne_reponse_enregistrer',
        picker => ({ campagne_id: picker.dataset.campagneId, structure_id: picker.dataset.structureId }),
        'reponse'
    );
}
window.addEventListener('DOMContentLoaded', lassoInitReponseToggle);

// Carte Leaflet des vues carte (lieux/structures/événements) — factorisé,
// même init pour les 3 pages (voir views/_lieux_carte.php,
// _structures_carte.php, _evenements_carte.php). Mémorise position + zoom
// dans sessionStorage (storageKey distinct par page) pour les restaurer si
// l'utilisateur revient en arrière depuis la fiche d'un marqueur (clic sur un
// lieu/structure/événement dans une popup, puis bouton Précédent) — sinon la
// carte se recentrait systématiquement sur l'ensemble des points, perdant le
// zoom/la position choisis manuellement. sessionStorage (pas localStorage) :
// ne doit pas persister au-delà de l'onglet.
function lassoInitCarteLieux(mapId, points, storageKey) {
    const map = L.map(mapId);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
    }).addTo(map);

    // Un point = une ville (déjà groupée par carte_points_grouper()), qui peut
    // contenir plusieurs fiches. Légèrement plus grand dès que le point en
    // regroupe plusieurs, pour repérer les villes à forte densité sans avoir
    // à ouvrir chaque popup — même couleur partout, pas de nombre affiché.
    points.forEach(p => {
        const n = p.count || 1;
        const taille = n > 1 ? Math.min(16 + n, 22) : 14;
        const icon = L.divIcon({
            className: 'carte-pin',
            iconSize: [taille, taille],
            iconAnchor: [taille / 2, taille / 2],
        });
        L.marker([p.lat, p.lon], { icon }).addTo(map).bindPopup(p.popup);
    });

    let vueRestauree = false;
    try {
        const sauvee = JSON.parse(sessionStorage.getItem(storageKey) || 'null');
        if (sauvee && typeof sauvee.lat === 'number' && typeof sauvee.lng === 'number' && typeof sauvee.zoom === 'number') {
            map.setView([sauvee.lat, sauvee.lng], sauvee.zoom, { animate: false });
            vueRestauree = true;
        }
    } catch (e) { /* sessionStorage indisponible (navigation privée…) : tant pis, pas de restauration */ }

    if (!vueRestauree) {
        if (points.length) {
            map.fitBounds(points.map(p => [p.lat, p.lon]), { padding: [30, 30], maxZoom: 12, animate: false });
        } else {
            map.setView([46.8, 2.5], 5, { animate: false });
        }
    }

    map.on('moveend', () => {
        try {
            const c = map.getCenter();
            sessionStorage.setItem(storageKey, JSON.stringify({ lat: c.lat, lng: c.lng, zoom: map.getZoom() }));
        } catch (e) {}
    });

    return map;
}

// Boutons « Nouveau »/« Annuler » qui affichent/masquent une ligne d'ajout
// (id ciblé par data-show/data-hide). Couvre compta_plan.php, projets.php
// et taux_horaires.php. data-focus (optionnel, sur le bouton data-show) donne
// le sélecteur du champ à focaliser à l'ouverture ; défaut : premier champ
// texte non caché. Délégué sur document : ce script est chargé dans <head>,
// avant que ces boutons n'existent dans le DOM.
document.addEventListener('click', e => {
    const show = e.target.closest('[data-show]');
    if (show) {
        const t = document.getElementById(show.dataset.show);
        if (!t) return;
        t.hidden = false;
        t.querySelector(show.dataset.focus || 'input:not([type=hidden])')?.focus();
        return;
    }
    const hide = e.target.closest('[data-hide]');
    if (hide) {
        const t = document.getElementById(hide.dataset.hide);
        if (t) t.hidden = true;
    }
    // Texte tronqué (> 200 caractères, ex. Remarques d'une fiche structure) :
    // « voir tout » révèle le texte complet, remplace le tronqué. Générique
    // (réutilisable pour d'autres champs longs) : cherche les deux spans
    // frères dans le même parent, pas d'id à câbler par champ.
    const voirTout = e.target.closest('.voir-tout-btn');
    if (voirTout) {
        const cell = voirTout.parentElement;
        cell.querySelector('.notes-tronquees').hidden = true;
        cell.querySelector('.notes-completes').hidden = false;
        voirTout.hidden = true;
    }
});

// Arbre hiérarchique avec glisser-déposer pour réordonner/reparenter (rangées
// .plan-row avec data-id/data-parent/data-depth) — factorisé depuis
// projets.php et compta_plan.php (mêmes classes CSS .plan-*/.dnd-on, voir
// assets/css/). Glisser une ligne calcule (parent, profondeur, ordre des frères)
// et soumet #reorder-form (id/parent_id/order — le serveur revalide toujours
// la cohérence, ex. cycles interdits ou profondeur imposée). Gère aussi le
// renommage en ligne (crayon → focus ; Entrée/blur soumet ; Échap annule) et
// le passage lecture seule → contrôles actifs (.dnd-on, une fois le JS prêt).
//
// opts.containerSelector : élément(s) recevant .dnd-on quand le JS est actif.
// opts.rowsSelector       : sélecteur des lignes .plan-row (généralement '.plan-row').
// opts.scrollKey          : clé sessionStorage pour restaurer le défilement.
// opts.formAction         : action des formulaires de la page (déclenche saveScroll à la soumission).
// opts.groupAttr          : optionnel — nom d'attribut data-<groupAttr> (ex. 'sens') quand
//                           plusieurs arbres indépendants coexistent sur la page (ex. plan comptable
//                           produits/charges) ; une ligne ne peut être déposée que parmi celles du
//                           même groupe. Omis si un seul arbre (projets, catégories de structures).
function lassoPlanArbre(opts) {
    const { containerSelector, rowsSelector, scrollKey, formAction, groupAttr = null } = opts;

    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const sc = sessionStorage.getItem(scrollKey);
    if (sc !== null) { sessionStorage.removeItem(scrollKey); window.scrollTo(0, parseInt(sc, 10) || 0); }
    const saveScroll = () => sessionStorage.setItem(scrollKey, window.scrollY);
    document.querySelectorAll('form[action="' + formAction + '"]').forEach(f => f.addEventListener('submit', saveScroll));

    document.querySelectorAll(containerSelector).forEach(el => el.classList.add('dnd-on'));

    document.querySelectorAll('.plan-edit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const row = btn.closest('.plan-row');
            row.classList.add('editing');
            const inp = row.querySelector('.plan-libelle');
            inp.dataset.orig = inp.value;
            inp.focus(); inp.select();
        });
    });
    // Annuler : referme la ligne et rend au champ sa valeur d'ouverture. Même
    // geste que la touche Échap ci-dessous — un bouton, parce qu'une croix se
    // voit et qu'Échap ne se devine pas.
    document.querySelectorAll('.plan-annuler-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const row = btn.closest('.plan-row');
            const inp = row.querySelector('.plan-libelle');
            if (inp && inp.dataset.orig !== undefined) { inp.value = inp.dataset.orig; }
            row.classList.remove('editing');
        });
    });
    document.querySelectorAll('.plan-libelle').forEach(inp => {
        const finir = () => inp.closest('.plan-row').classList.remove('editing');
        inp.addEventListener('change', () => {
            const f = inp.closest('form');
            (f.requestSubmit ? f.requestSubmit() : f.submit());
        });
        // Le champ perd le focus dès qu'on vise un bouton de la ligne : refermer
        // aussitôt les ferait disparaître sous le curseur avant le clic. On ne
        // referme donc que si le focus a quitté la ligne entière.
        inp.addEventListener('blur', () => {
            setTimeout(() => {
                const row = inp.closest('.plan-row');
                if (row && !row.contains(document.activeElement)) { finir(); }
            }, 0);
        });
        inp.addEventListener('keydown', e => {
            if (e.key === 'Escape') { inp.value = inp.dataset.orig ?? inp.value; finir(); inp.blur(); }
            else if (e.key === 'Enter') { e.preventDefault(); inp.blur(); }
        });
    });

    const INDENT = 22; // px par niveau
    let dragId = null, dragGroup = null, startX = 0, indic = null;
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

    document.querySelectorAll('.plan-grip').forEach(g => {
        g.addEventListener('dragstart', e => {
            const row = g.closest('.plan-row');
            dragId = row.dataset.id; startX = e.clientX;
            dragGroup = groupAttr ? row.dataset[groupAttr] : null;
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', dragId);
        });
    });

    function visibles() {
        const sel = groupAttr ? rowsSelector + '[data-' + groupAttr + '="' + dragGroup + '"]' : rowsSelector;
        const all = [...document.querySelectorAll(sel)]
            .map(r => ({ id: r.dataset.id, parent: r.dataset.parent || '0', depth: +r.dataset.depth, el: r }));
        const byId = {}; all.forEach(i => byId[i.id] = i);
        const estDescendant = id => { let c = byId[id]; while (c) { if (c.id === dragId) return true; c = byId[c.parent]; } return false; };
        return { liste: all.filter(i => i.id !== dragId && !estDescendant(i.id)), byId };
    }

    // Projette (parent, ancre, profondeur) pour un dépôt à la ligne survolée.
    // Si le curseur est dans le tiers supérieur de la première ligne visible,
    // insère avant elle (permet de placer en tête de liste).
    function projeter(e) {
        if (!dragId) return null;
        const over = e.target.closest('.plan-row');
        if (!over) return null;
        if (groupAttr && over.dataset[groupAttr] !== dragGroup) return null;
        const { liste, byId } = visibles();
        const idx = liste.findIndex(i => i.id === over.dataset.id);
        if (idx < 0) return null;

        const rOver = over.getBoundingClientRect();
        const avantPremier = idx === 0 && e.clientY < rOver.top + rOver.height * 0.38;

        let prev, next, depth, parent, anchor;
        if (avantPremier) {
            depth = 0; parent = '0'; anchor = null;
            next = liste[0];
        } else {
            prev = liste[idx]; next = liste[idx + 1];
            const dragDepth = Math.round((e.clientX - startX) / INDENT);
            const maxDepth = prev.depth + 1;
            const minDepth = next ? next.depth : 0;
            depth = clamp(prev.depth + dragDepth, minDepth, maxDepth);
            if (depth === prev.depth + 1) {
                parent = prev.id; anchor = null;
            } else {
                let cur = prev;
                while (cur && cur.depth > depth) cur = byId[cur.parent];
                parent = cur ? cur.parent : '0'; anchor = cur ? cur.id : null;
            }
        }

        const freres = liste.filter(i => i.parent === parent).map(i => i.id);
        let order;
        if (anchor === null) order = [dragId, ...freres];
        else { const k = freres.indexOf(anchor); order = [...freres.slice(0, k + 1), dragId, ...freres.slice(k + 1)]; }
        return { parent: parent === '0' ? '' : parent, order, depth, afterEl: over, avantPremier };
    }

    function showIndic(p) {
        if (!indic) {
            indic = document.createElement('div');
            indic.className = 'plan-indic';
            document.body.appendChild(indic);
        }
        const r = p.afterEl.getBoundingClientRect();
        const off = p.depth * INDENT;
        const y = p.avantPremier ? r.top : r.bottom;
        indic.style.display = 'block';
        indic.style.top = (y - 1) + 'px';
        indic.style.left = (r.left + off) + 'px';
        indic.style.width = Math.max(40, r.right - r.left - off - 12) + 'px';
    }
    function hideIndic() { if (indic) indic.style.display = 'none'; }

    document.addEventListener('dragover', e => {
        const p = projeter(e);
        if (!p) { hideIndic(); return; }
        e.preventDefault();
        showIndic(p);
    });
    document.addEventListener('drop', e => {
        const p = projeter(e);
        hideIndic();
        if (!p) return;
        e.preventDefault();
        const f = document.getElementById('reorder-form');
        f.querySelector('[name=id]').value = dragId;
        f.querySelector('[name=parent_id]').value = p.parent;
        f.querySelector('[name=order]').value = p.order.join(',');
        saveScroll();
        f.submit();
    });
    document.addEventListener('dragend', hideIndic);
}

// Liste PLATE réordonnable par glisser-déposer — variante sans hiérarchie de
// lassoPlanArbre() (?p=postes). Même vocabulaire visuel : .plan-row / .plan-grip
// / .plan-indic, .dnd-on qui bascule la ligne en lecture (le crayon .plan-edit-btn
// ouvre le formulaire, .plan-annuler-btn le referme), et les replis .plan-fallback
// masqués dès que le glisser-déposer est actif.
//
// Le dépôt renseigne #reorder-form (id + ordre complet) et l'envoie : c'est le
// serveur qui renumérote, la page n'invente aucun ordre local.
// CRAYON D'EN-TÊTE D'UNE SECTION (.section-editable > … .edit-toggle-btn) :
// bascule la section en mode modification — seules alors apparaissent ses
// commandes lier/délier (.edit-only, masquées par défaut, voir assets/css/). Le
// crayon devient une croix (« Annuler ») tant que l'édition est ouverte.
// Délégué au document : il sert les structures liées d'une fiche structure
// comme les rattachements d'une fiche personne (docs/UI.md § 2b). La croix
// référence le sprite, où le bouton de fermeture du panneau latéral l'a déjà
// déposée sur toute page du gabarit.
document.addEventListener('click', function (e) {
    const btn = e.target.closest('.edit-toggle-btn');
    if (!btn) return;
    const sec = btn.closest('.section-editable');
    if (!sec) return;
    if (!btn.dataset.titreDefaut) {
        btn.dataset.titreDefaut = btn.title;
        btn.dataset.ariaDefaut = btn.getAttribute('aria-label') || btn.title;
        btn.dataset.iconeDefaut = btn.innerHTML;
    }
    const on = sec.classList.toggle('editing');
    btn.classList.toggle('on', on);
    btn.innerHTML = on ? '<svg class="ico" aria-hidden="true"><use href="#ico-x"></use></svg>' : btn.dataset.iconeDefaut;
    btn.title = on ? 'Annuler' : btn.dataset.titreDefaut;
    btn.setAttribute('aria-label', on ? 'Annuler' : btn.dataset.ariaDefaut);
});

// AJOUT D'UNE LIGNE À UNE LISTE DÉJÀ AFFICHÉE, sans recharger la page.
//
// Déclaré sur le formulaire, jamais écrit par écran (docs/UI.md § 5) :
//
//   data-ajout="<sélecteur de la liste>"   où la ligne s'insère
//   data-ajout-vide="<sélecteur>"          le « rien pour l'instant » qu'elle remplace
//   data-ajout-message="…"                 la pastille de confirmation
//   data-ajout-ferme="<paramètre>"         le formulaire s'efface après coup, et
//                                          l'adresse perd ce paramètre d'URL
//   data-ajout-fleches                     remet à jour les flèches d'extrémité
//
// Après l'insertion, l'événement `lasso:ligne-ajoutee` porte la ligne neuve :
// une page qui a du travail à finir dessus (calculer un total) s'y abonne, au
// lieu de réobserver le document.
//
// Variante : data-remplace="<sélecteur>" quand la nouveauté n'est pas une ligne
// autonome — une étiquette se glisse entre les autres et avant le « + », un lien
// unique remplace ce qui s'affichait. La route renvoie alors le BLOC entier.
//
// La route répond `{ok:true, html:"<la ligne rendue>"}` — le même gabarit que la
// liste, jamais une copie (reponse_ajout_json(), lib/helpers.php).
//
// Deux échecs, deux conduites : une erreur MÉTIER (fichier trop lourd, doublon)
// revient en JSON et s'affiche au-dessus du formulaire, qui garde la saisie ; un
// échec RÉSEAU renvoie le formulaire de façon classique, la page se recharge et
// montre l'état réel plutôt que de laisser croire à un ajout.
document.addEventListener('submit', async e => {
    const form = e.target.closest('form[data-ajout], form[data-remplace]');
    if (!form) return;
    e.preventDefault();
    const bouton = form.querySelector('button[type=submit]');
    if (bouton) bouton.disabled = true;

    const fd = new FormData(form);
    fd.append('retour', 'json');
    const data = await fetch(form.getAttribute('action') || location.href,
        { method: 'POST', body: fd }).then(r => r.json()).catch(() => null);
    if (!data) { form.submit(); return; }
    if (bouton) bouton.disabled = false;
    if (!data.ok) {
        let err = form.querySelector('.ajout-err');
        if (!err) {
            err = document.createElement('p');
            err.className = 'err ajout-err';
            form.prepend(err);
        }
        err.textContent = data.erreur || 'L\u2019ajout a échoué.';
        return;
    }
    form.querySelector('.ajout-err')?.remove();

    // data-remplace : le bloc entier est re-rendu. C'est ce qu'il faut quand la
    // nouveauté n'est pas une ligne autonome — une étiquette se glisse entre les
    // autres et avant le « + », un lien unique remplace ce qui s'affichait.
    if (form.dataset.remplace) {
        const bloc = document.querySelector(form.dataset.remplace);
        if (!bloc) { location.reload(); return; }
        bloc.innerHTML = data.html;
        if ('ajoutFerme' in form.dataset) {
            form.hidden = true;
        }
        form.reset();
        if (form.dataset.ajoutMessage) lassoToast(form.dataset.ajoutMessage);
        return;
    }

    // La liste peut ne pas exister encore : c'est le premier élément, et sa
    // place est tenue par le message « rien pour l'instant ».
    const vide = form.dataset.ajoutVide ? document.querySelector(form.dataset.ajoutVide) : null;
    let liste = document.querySelector(form.dataset.ajout);
    if (!liste && vide) {
        liste = document.createElement(vide.dataset.ajoutListe || 'ul');
        liste.className = form.dataset.ajout.replace(/^[.#]/, '');
        vide.replaceWith(liste);
    }
    if (!liste) { location.reload(); return; }   // structure inattendue : on ne devine pas
    vide?.remove();
    liste.insertAdjacentHTML('beforeend', data.html);
    // La page peut avoir besoin de finir le travail sur la ligne neuve (calculer
    // un total, par exemple) : elle l'apprend par cet événement plutôt qu'en
    // réobservant le document.
    const neuve = liste.lastElementChild;
    if (neuve) document.dispatchEvent(new CustomEvent('lasso:ligne-ajoutee', { detail: neuve }));

    if ('ajoutFleches' in form.dataset) {
        liste.querySelectorAll('.plan-row').forEach((row, i, rows) => {
            const [haut, bas] = row.querySelectorAll('.plan-fallback button');
            if (haut) haut.disabled = i === 0;
            if (bas) bas.disabled = i === rows.length - 1;
        });
    }
    if ('ajoutFerme' in form.dataset) {
        form.remove();
        const url = new URL(location.href);
        url.searchParams.delete(form.dataset.ajoutFerme);
        history.replaceState(null, '', url);
    } else {
        form.reset();
        // reset() ne touche pas la valeur d'un champ caché (c'est son attribut
        // qu'on écrit) : la recherche gardait le choix précédent, et un second
        // envoi reliait la même chose.
        form.querySelectorAll('.cat-search-val').forEach(v => { v.value = ''; });
        form.querySelectorAll('.cat-search-input').forEach(i => { i.value = ''; });
    }
    if (form.dataset.ajoutMessage) lassoToast(form.dataset.ajoutMessage);
});

function lassoOrdreListe(opts) {
    const { containerSelector, rowsSelector, scrollKey, formAction, groupAttr = null } = opts;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const memo = sessionStorage.getItem(scrollKey);
    if (memo !== null) { sessionStorage.removeItem(scrollKey); window.scrollTo(0, parseInt(memo, 10) || 0); }
    const saveScroll = () => sessionStorage.setItem(scrollKey, window.scrollY);
    document.querySelectorAll('form[action="' + formAction + '"]').forEach(f => f.addEventListener('submit', saveScroll));
    document.querySelectorAll(containerSelector).forEach(el => el.classList.add('dnd-on'));

    // Écouteurs DÉLÉGUÉS et non posés ligne à ligne : une ligne ajoutée en
    // arrière-plan (déroulé d'un événement) doit avoir son crayon et sa poignée
    // sans qu'on rebranche quoi que ce soit.
    document.addEventListener('click', e => {
        const crayon = e.target.closest('.plan-edit-btn');
        if (crayon) {
            const row = crayon.closest(rowsSelector);
            if (!row) return;
            row.classList.add('editing');
            row.querySelector('.plan-edit input, .plan-edit select')?.focus();
            return;
        }
        const annul = e.target.closest('.plan-annuler-btn');
        if (annul) { annul.closest(rowsSelector)?.classList.remove('editing'); }
    });

    let dragId = null, indic = null;
    document.addEventListener('dragstart', e => {
        const g = e.target.closest('.plan-grip');
        if (!g) return;
        const row = g.closest(rowsSelector);
        if (!row) return;
        dragId = row.dataset.id;
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', dragId);
    });

    // Projette un dépôt : la ligne survolée, et si le curseur est dans sa moitié
    // haute, l'insertion se fait AVANT elle (sinon après). Avec groupAttr, on
    // refuse de déposer dans un autre groupe (déductions / charges) : l'ordre
    // renvoyé reste celui de TOUTE la liste, dans l'ordre du document.
    function projeter(e) {
        if (!dragId) return null;
        const over = e.target.closest(rowsSelector);
        if (!over || over.dataset.id === dragId) return null;
        if (groupAttr) {
            const source = document.querySelector(rowsSelector + '[data-id="' + dragId + '"]');
            if (!source || over.dataset[groupAttr] !== source.dataset[groupAttr]) return null;
        }
        const r = over.getBoundingClientRect();
        const avant = e.clientY < r.top + r.height * 0.5;
        const ids = [...document.querySelectorAll(rowsSelector)].map(x => x.dataset.id).filter(i => i !== dragId);
        const k = ids.indexOf(over.dataset.id);
        const order = [...ids.slice(0, avant ? k : k + 1), dragId, ...ids.slice(avant ? k : k + 1)];
        return { order, el: over, avant };
    }
    function showIndic(p) {
        if (!indic) {
            indic = document.createElement('div');
            indic.className = 'plan-indic';
            document.body.appendChild(indic);
        }
        const r = p.el.getBoundingClientRect();
        indic.style.display = 'block';
        indic.style.top = ((p.avant ? r.top : r.bottom) - 1) + 'px';
        indic.style.left = r.left + 'px';
        indic.style.width = Math.max(40, r.width - 12) + 'px';
    }
    function hideIndic() { if (indic) indic.style.display = 'none'; }

    document.addEventListener('dragover', e => {
        const p = projeter(e);
        if (!p) { hideIndic(); return; }
        e.preventDefault();
        showIndic(p);
    });
    // Le dépôt part en AJAX : recharger la page pour déplacer une ligne coûtait
    // un aller-retour complet, faisait clignoter l'écran et obligeait à
    // mémoriser la position de défilement pour la restaurer ensuite.
    //
    // La ligne n'est déplacée dans le document qu'APRÈS l'accusé de réception :
    // ce qui s'affiche est ce qui est enregistré, jamais un pari. Et c'est le
    // MÊME ordre — celui que projeter() a calculé et envoyé — qui est appliqué
    // ici, donc rien ne peut diverger.
    //
    // Repli en cas d'échec (réseau coupé, session expirée) : l'envoi classique
    // du formulaire, qui rechargera la page et montrera l'état réel plutôt que
    // de laisser une ligne déplacée à l'écran et pas en base.
    document.addEventListener('drop', async e => {
        const p = projeter(e);
        hideIndic();
        if (!p) return;
        e.preventDefault();
        const f = document.getElementById('reorder-form');
        f.querySelector('[name=id]').value = dragId;
        f.querySelector('[name=order]').value = p.order.join(',');
        const ligne = document.querySelector(rowsSelector + '[data-id="' + dragId + '"]');
        const cible = p.el, avant = p.avant;

        const fd = new FormData(f);
        fd.append('retour', 'json');
        const data = await fetch(formAction, { method: 'POST', body: fd })
            .then(r => r.json()).catch(() => null);
        if (!data || !data.ok) {
            saveScroll();
            f.submit();
            return;
        }
        // Un simple déplacement de nœud, pas une reconstruction : les autres
        // lignes gardent leurs écouteurs, leur état d'édition et leur défilement.
        if (ligne && cible) { avant ? cible.before(ligne) : cible.after(ligne); }
    });
    document.addEventListener('dragend', hideIndic);
}

// Raccourci « / » : place le curseur dans le champ de recherche de la page
// (recherche unifiée du tableau de bord, ou recherche d'une liste). Ignoré dès
// que l'utilisateur est déjà en train de saisir quelque part — sinon taper « / »
// dans un champ de texte volerait le focus au lieu d'écrire le caractère.
window.addEventListener('DOMContentLoaded', () => {
    // Ordre voulu : la recherche unifiée du tableau de bord, puis celle de la
    // page (la liste affichée), et seulement à défaut celle du rail. Sans
    // l'exclusion, le champ du rail — présent sur TOUTES les pages et premier
    // dans le DOM — volait le raccourci à la recherche de la liste.
    const champ = document.getElementById('recherche-globale')
        || document.querySelector('.recherche-form:not(.side-recherche) input[type="search"]')
        || document.querySelector('.side-recherche input[type="search"]');
    if (!champ) return;
    document.addEventListener('keydown', e => {
        if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
        const a = document.activeElement;
        if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.tagName === 'SELECT' || a.isContentEditable)) return;
        e.preventDefault();
        champ.focus();
        champ.select();
    });
});

// Recherche du rail : les réponses s'affichent dans la colonne, sans quitter la
// page (?p=recherche_suggestions, lib/routes.php). Le formulaire reste un vrai
// formulaire : Entrée sans sélection ouvre la page de résultats complète, et
// tout fonctionne encore sans JavaScript.
//
// Les titres viennent de la base : ils sont posés en textContent, jamais en
// innerHTML — une structure nommée « <img onerror=… > » est un nom valide.
window.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.side-recherche');
    if (!form) return;
    const champ = form.querySelector('input[type="search"]');
    const min   = parseInt(form.dataset.min || '2', 10);
    const panneau = document.createElement('div');
    panneau.className = 'side-resultats';
    panneau.hidden = true;
    form.after(panneau);

    let dernier = null, ctrl = null, minuteur = 0, actif = -1;
    const liens = () => Array.from(panneau.querySelectorAll('a'));

    function fermer() {
        panneau.hidden = true;
        panneau.replaceChildren();
        actif = -1;
    }

    function surligner(i) {
        const l = liens();
        if (!l.length) return;
        actif = (i + l.length) % l.length;
        l.forEach((a, k) => a.classList.toggle('on', k === actif));
        l[actif].scrollIntoView({ block: 'nearest' });
    }

    function dessiner(data) {
        panneau.replaceChildren();
        if (data.tropCourt) { fermer(); return; }
        actif = -1;

        if (!data.groupes.length) {
            const vide = document.createElement('p');
            vide.className = 'side-resultats-vide';
            vide.textContent = 'Aucun résultat';
            panneau.appendChild(vide);
            panneau.hidden = false;
            return;
        }

        data.groupes.forEach(groupe => {
            const titre = document.createElement('p');
            titre.className = 'side-resultats-groupe';
            // Le registre des types : une personne, un document, un événement —
            // la teinte est posée par le CSS d'après cet attribut.
            titre.dataset.type = groupe.type || '';
            titre.textContent = groupe.label;
            const compte = document.createElement('span');
            compte.textContent = groupe.total;
            titre.appendChild(compte);
            panneau.appendChild(titre);

            groupe.resultats.forEach(r => {
                const a = document.createElement('a');
                a.href = r.url;
                a.className = 'side-resultat';
                const nom = document.createElement('span');
                nom.className = 'side-resultat-nom';
                nom.textContent = r.titre;
                a.appendChild(nom);
                if (r.sous_titre) {
                    const sous = document.createElement('span');
                    sous.className = 'side-resultat-sous';
                    sous.textContent = r.sous_titre;
                    a.appendChild(sous);
                }
                panneau.appendChild(a);
            });
        });

        const tout = document.createElement('a');
        tout.href = '?p=recherche&q=' + encodeURIComponent(data.q);
        tout.className = 'side-resultats-tout';
        tout.textContent = 'Tout voir (' + data.total + ')';
        panneau.appendChild(tout);
        panneau.hidden = false;
    }

    function chercher() {
        const q = champ.value.trim();
        if (q === dernier) return;
        dernier = q;
        if (q.length < min) { fermer(); return; }
        if (ctrl) ctrl.abort();
        ctrl = new AbortController();
        fetch('?p=recherche_suggestions&q=' + encodeURIComponent(q), { signal: ctrl.signal })
            .then(r => r.ok ? r.json() : Promise.reject())
            .then(dessiner)
            .catch(() => {});   // requête annulée par la frappe suivante, ou réseau coupé
    }

    champ.addEventListener('input', () => {
        clearTimeout(minuteur);
        minuteur = setTimeout(chercher, 180);
    });
    champ.addEventListener('focus', () => { if (champ.value.trim().length >= min && !panneau.firstChild) { dernier = null; chercher(); } });

    champ.addEventListener('keydown', e => {
        if (e.key === 'Escape') { fermer(); return; }
        if (panneau.hidden) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); surligner(actif + 1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); surligner(actif - 1); }
        else if (e.key === 'Enter' && actif >= 0) { e.preventDefault(); liens()[actif].click(); }
    });

    document.addEventListener('click', e => {
        if (!form.contains(e.target) && !panneau.contains(e.target)) fermer();
    });
});

// Loupe des champs qui filtrent en direct (employés, projets, écritures d'un
// axe) : il n'y a pas de formulaire à soumettre, donc champ_recherche() rend un
// type="button" — le clic ramène simplement le focus dans le champ. Sans ça, la
// loupe serait le seul élément de l'interface qui a l'air cliquable sans rien
// faire. Les champs à l'intérieur d'un <form> reçoivent un vrai submit et ne
// passent pas par ici.
document.addEventListener('click', e => {
    const btn = e.target.closest('.search-go[type="button"]');
    if (!btn) return;
    const champ = btn.parentElement.querySelector('input[type="search"]');
    if (champ) champ.focus();
});

// ---------------------------------------------------------------- ERGONOMIE
// 1) Marge de pardon autour des cases à cocher : un clic qui tombe jusqu'à 3px
// à côté de la case compte comme un clic dessus. Une case fait 13px de côté —
// la manquer de peu est fréquent, et dans une liste ce raté ne se contente pas
// de ne rien faire : la ligne est cliquable, donc le clic ouvre la fiche et
// fait perdre la sélection en cours.
//
// En phase de CAPTURE, et non en bulle : l'écouteur de ligne cliquable
// (views/layout.php) est posé sur le <tr>, donc un ancêtre de la cible — en
// bulle il se déclencherait avant nous et la navigation aurait déjà eu lieu.
// La capture descend depuis document, on passe donc en premier et on peut
// arrêter l'événement.
//
// Le tour de CSS habituel (bordure transparente pour élargir la boîte) ne
// fonctionne pas ici : les cases gardent leur rendu natif (assets/css/ ne pose
// appearance:none que sur :not([type=checkbox]):not([type=radio])), et le
// navigateur ignore la bordure — vérifié, la boîte reste à 13x13.
const CASE_PARDON_PX = 3;
document.addEventListener('click', e => {
    // Clic déjà servi par la case elle-même, son <label>, ou un autre contrôle.
    if (e.target.closest('input, label, button, a, select, textarea')) return;

    // Recherche au plus près : on remonte de trois niveaux au maximum, en
    // s'arrêtant au premier ancêtre qui contient des cases. Évite de mesurer
    // toutes les cases d'une liste de plusieurs centaines de lignes à chaque
    // clic de la page.
    let cases = [];
    let noeud = e.target;
    for (let i = 0; i < 3 && noeud && noeud !== document.body; i++) {
        cases = noeud.querySelectorAll('input[type="checkbox"]:not(:disabled)');
        if (cases.length) break;
        noeud = noeud.parentElement;
    }
    if (!cases.length) return;

    for (const c of cases) {
        const r = c.getBoundingClientRect();
        if (!r.width) continue; // case masquée
        const dedans = e.clientX >= r.left - CASE_PARDON_PX && e.clientX <= r.right + CASE_PARDON_PX
                    && e.clientY >= r.top - CASE_PARDON_PX && e.clientY <= r.bottom + CASE_PARDON_PX;
        if (!dedans) continue;
        e.preventDefault();
        e.stopPropagation();
        c.checked = !c.checked;
        c.dispatchEvent(new Event('change', { bubbles: true }));
        return;
    }
}, true);

// 2) Mémoire de la sélection d'une liste. Cocher plusieurs lignes puis ouvrir
// une fiche pour vérifier un détail faisait perdre toute la sélection au
// retour — il fallait tout recocher. On la conserve donc le temps de la
// session d'onglet.
//
// sessionStorage (et non localStorage) : la sélection est un état de travail
// courant, pas une préférence — elle doit disparaître avec l'onglet, et rester
// propre à cet onglet si la même liste est ouverte deux fois.
//
// Clé par route (?p=…) : deux listes différentes ne doivent pas partager leur
// sélection. Les valeurs absentes de la page (filtre différent, ligne
// supprimée) sont simplement ignorées au retour.
//
// Elle ne survit pas à la session de CONNEXION : un onglet resté ouvert garde
// son sessionStorage à travers une expiration et une reconnexion — le même
// compte ou un autre aurait retrouvé des lignes cochées la veille, prêtes pour
// une suppression groupée. Toute page hors session (body.auth-bg : connexion,
// mot de passe oublié) efface donc les sélections ; une session expirée passe
// forcément par elle.
(function () {
    const PREFIXE = 'lasso:selection:';
    const cle = PREFIXE + (new URLSearchParams(location.search).get('p') || 'defaut');
    const cases = () => document.querySelectorAll('.row-check');

    function memoriser() {
        const ids = [...cases()].filter(c => c.checked).map(c => c.value);
        try {
            ids.length ? sessionStorage.setItem(cle, JSON.stringify(ids))
                       : sessionStorage.removeItem(cle);
        } catch (e) { /* stockage indisponible (navigation privée stricte) : tant pis */ }
    }

    window.addEventListener('DOMContentLoaded', () => {
        // app.js est chargé dans <head> : <body> n'existe qu'ici.
        if (document.body.classList.contains('auth-bg')) {
            try {
                Object.keys(sessionStorage).filter(k => k.startsWith(PREFIXE))
                    .forEach(k => sessionStorage.removeItem(k));
            } catch (e) { /* stockage indisponible : rien à effacer */ }
            return;
        }
        const liste = cases();
        if (!liste.length) return;

        let ids = [];
        try { ids = JSON.parse(sessionStorage.getItem(cle) || '[]'); } catch (e) { ids = []; }
        if (Array.isArray(ids) && ids.length) {
            const voulus = new Set(ids);
            let restaurees = 0;
            liste.forEach(c => { if (voulus.has(c.value)) { c.checked = true; restaurees++; } });
            // Un seul évènement après coup : les scripts de liste
            // (views/compta_ecritures.php, views/structures.php) écoutent
            // « change » pour afficher leur barre d'actions groupées. Ils sont
            // attachés par un script en fin de <body>, donc avant ce
            // DOMContentLoaded — la barre se met bien à jour.
            if (restaurees) liste[0].dispatchEvent(new Event('change', { bubbles: true }));
        }

        liste.forEach(c => c.addEventListener('change', memoriser));

        // La sélection est consommée par l'action groupée : ne pas la faire
        // réapparaître sur la liste après le traitement.
        const form = document.getElementById('bulkform');
        if (form) form.addEventListener('submit', () => {
            try { sessionStorage.removeItem(cle); } catch (e) {}
        });
    });
})();

// ------------------------------------------------ FILTRE DE COLONNE ARBORESCENT
// Les catégories d'un entonnoir (?p=structures, ?p=compta_ecritures) : une
// catégorie qui en contient d'autres porte un chevron et se replie, comme un
// onglet dépliable du rail. filtre_colonne_html() (lib/helpers/listes.php) pose
// le bouton sur ces rangées et EMBOÎTE leurs descendants dans une branche qui
// les suit — c'est sa hauteur que le CSS anime.
//
// ⚠️ C'est le repli qui est posé par le script, PAS le dépli : une branche est
// ouverte tant que data-replie n'est pas là. Sans JavaScript la liste reste
// donc entière, et un plan comptable garde ses sous-catégories atteignables —
// le chevron est un confort, pas le seul chemin vers elles. L'inverse (replié
// par défaut en CSS, déplié au clic) les aurait rendues invisibles à qui n'a
// pas de script, sans rien pour les récupérer.
//
// ⚠️ DOMContentLoaded, comme tout ce qui touche au DOM dans ce fichier : il est
// chargé dans le <head> SANS defer (views/layout.php), donc une IIFE nue s'y
// exécute avant que la liste existe — et ne trouve rien, sans la moindre
// erreur.
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.col-filter-options').forEach(liste => {
        const boutons = [...liste.querySelectorAll('.cat-chevron')];
        if (!boutons.length) return;

        // Qui commande quoi : le chevron bascule data-replie sur SA rangée, et
        // c'est le CSS qui referme la branche posée juste après elle. Rien à
        // masquer ni à recalculer ici — une rangée n'a pas à savoir si un
        // ancêtre est replié, elle est dedans.
        // Au premier passage (initial), l'état est posé sec : sinon toutes les
        // branches s'animeraient au chargement de la page.
        const etat = (opt, replie, initial) => {
            const br = opt.nextElementSibling;
            opt.querySelector(':scope > .cat-chevron').setAttribute('aria-expanded', replie ? 'false' : 'true');
            const basculer = () => opt.toggleAttribute('data-replie', replie);
            if (initial || !br) { basculer(); return; }
            lassoPlierAnime(br, replie, basculer);
        };

        // Tout se replie au chargement, SAUF ce qui contient une case cochée :
        // un filtre actif qu'on ne voit pas est un filtre qu'on ne pense pas à
        // retirer. L'emboîtement fait le reste du travail — une coche profonde
        // laisse aussi ouverts tous ses ancêtres, chacun la trouvant chez lui.
        boutons.forEach(btn => {
            const opt = btn.closest('.col-filter-opt');
            etat(opt, !opt.nextElementSibling?.querySelector('input:checked'), true);
        });

        liste.addEventListener('click', ev => {
            const btn = ev.target.closest('.cat-chevron');
            if (!btn || !liste.contains(btn)) return;
            ev.preventDefault();
            const opt = btn.closest('.col-filter-opt');
            etat(opt, !opt.hasAttribute('data-replie'), false);
        });
    });
});

// ------------------------------------------------- COMPORTEMENTS DÉCLARATIFS
// Remplacent les 85 attributs onclick/onsubmit/onchange qui parsemaient les
// vues. Motif : le balisage DÉCLARE l'intention (data-confirm, data-print…) et
// le comportement vit ici, en un seul endroit.
//
// Ce n'est pas qu'une question de style : un attribut de gestionnaire est du
// script inline, que la politique de sécurité de contenu ne peut autoriser
// qu'avec 'unsafe-inline' — lequel désarme l'essentiel de la protection contre
// l'injection de script. Un nonce ne les couvre pas (il ne s'applique qu'aux
// balises <script>). Les supprimer est donc le préalable au durcissement de la
// CSP, pas un simple rangement.

// Confirmation avant une action destructrice. Sur un <form> : intercepte l'envoi.
// Sur un bouton ou un lien : intercepte le clic.
// Un data-confirm VIDE ne demande rien : certains écrans le posent en JS puis
// le vident selon le contexte (voir views/fiches_importer.php, où le message
// dépend du type d'import choisi). Sans ce garde-fou, ils afficheraient une
// boîte de dialogue sans texte.
document.addEventListener('submit', e => {
    const message = e.target.getAttribute?.('data-confirm');
    if (message && !confirm(message)) e.preventDefault();
});
document.addEventListener('click', e => {
    const el = e.target.closest('[data-confirm]');
    if (!el || el.tagName === 'FORM') return; // les formulaires passent par 'submit'
    const message = el.getAttribute('data-confirm');
    if (message && !confirm(message)) {
        e.preventDefault();
        e.stopPropagation();
    }
});

// Message flottant créé côté script, pour les enregistrements qui ne rechargent
// pas la page : sans lui, un geste réussi ne dirait rien. Même apparence et même
// durée de vie que les messages rendus par le serveur (views/layout.php).
function lassoToast(texte, classe = 'ok') {
    const el = document.createElement('p');
    el.className = classe + ' flash';
    el.textContent = texte;
    document.body.appendChild(el);
    setTimeout(() => {
        el.classList.add('flash-out');
        setTimeout(() => el.remove(), 400);
    }, 3000);
}

// Soumission du formulaire porteur dès qu'un champ change (filtres par année,
// sélecteurs de période…).
//
// data-ajax sur le FORMULAIRE : l'envoi part en arrière-plan plutôt que de
// recharger la page. Réservé aux réglages qui ne changent QUE leur propre ligne
// — un interrupteur actif/inactif, l'axe d'une ligne de facture : l'état visible
// est déjà porté par le champ lui-même, il n'y a rien à re-rendre. Recharger une
// facture entière pour un menu faisait perdre la position de défilement.
//
// Repli : si l'appel échoue (réseau coupé, session expirée), l'envoi classique
// prend le relais et la page montre l'état réel, plutôt que de laisser un
// interrupteur basculé à l'écran et pas en base.
async function lassoEnvoyerEnFond(form) {
    const fd = new FormData(form);
    fd.append('retour', 'json');
    const data = await fetch(form.getAttribute('action') || location.href,
        { method: 'POST', body: fd }).then(r => r.json()).catch(() => null);
    if (!data || !data.ok) { form.submit(); return; }
    lassoToast(form.dataset.ajax || 'Enregistré.');
}

document.addEventListener('change', e => {
    const el = e.target.closest('[data-submit-on-change]');
    if (!el || !el.form) return;
    if (el.form.hasAttribute('data-ajax')) { lassoEnvoyerEnFond(el.form); return; }
    el.form.submit();
});

// Soumission d'un formulaire désigné par son id, quand le champ vit en dehors.
document.addEventListener('change', e => {
    const el = e.target.closest('[data-submit-form]');
    if (!el) return;
    document.getElementById(el.getAttribute('data-submit-form'))?.submit();
});

// Navigation vers une URL construite à partir de la valeur choisie : le
// balisage fournit le préfixe, la valeur est ajoutée telle quelle.
document.addEventListener('change', e => {
    const el = e.target.closest('[data-go-on-change]');
    if (el) location.href = el.getAttribute('data-go-on-change') + encodeURIComponent(el.value);
});

// Impression de la page (aperçus, fiches).
document.addEventListener('click', e => {
    if (e.target.closest('[data-print]')) { e.preventDefault(); window.print(); }
});

// Ajout d'étiquette sur ?p=structures : un seul formulaire pour toute la page,
// déplacé dans la cellule de la ligne dont on clique le « + ».
//
// Il était auparavant rendu DANS CHAQUE LIGNE, avec à chaque fois un jeton
// CSRF et la liste complète des étiquettes — 1834 octets par ligne, 40 % du
// poids de la page, pour un formulaire dont un seul sert à la fois.
//
// Le déplacer (plutôt que le recréer) conserve ses écouteurs : ceux de
// l'autocomplétion sont posés sur l'élément lui-même par lassoInitTagSuggest(),
// et suivent donc le nœud.
// Formulaire d'étiquette MUTUALISÉ de ?p=structures : un seul exemplaire pour
// toute la liste, déplacé dans la ligne dont on a cliqué le « + ».
// L'identifiant lui est propre (« -liste ») : la fiche structure a son propre
// formulaire d'étiquette, et tant qu'ils partageaient « tag-ajouter-form »,
// c'est celui de la FICHE que ce code attrapait — il y remettait structure_id à
// vide, faute de data-tag-structure sur son bouton, et l'ajout partait avec un
// id 0, donc en violation de clé étrangère.
// Menu à cocher posé DANS un formulaire (choix_coches_html(), lib/helpers.php) :
// son bouton nomme ce qui est coché. Le serveur l'écrit au rendu ; ici on le
// refait à chaque case, sinon il continuait d'annoncer « Aucun projet » alors
// qu'on venait d'en choisir un — et jusqu'à l'enregistrement.
//
// Même règle que la version PHP : les deux premiers noms, puis « +N ». La
// recomposition est différée d'un tour de boucle, parce que « Tout » coche les
// autres cases APRÈS avoir déclenché son propre événement.
function lassoInitChoixCoches() {
    document.querySelectorAll('.choix-coches').forEach(bloc => {
        if (bloc.dataset.choixBound) return;
        bloc.dataset.choixBound = '1';
        const bouton = bloc.querySelector('.col-filter-btn');
        const lib = bloc.querySelector('.col-filter-lib');
        if (!bouton || !lib) return;
        const vide = bloc.getAttribute('data-vide') || 'Tout';
        const majuscule = () => {
            const noms = [...bloc.querySelectorAll('.col-filter-options input[type="checkbox"]:checked')]
                .map(c => c.parentElement.textContent.trim());
            bouton.classList.toggle('on', noms.length > 0);
            lib.textContent = noms.length
                ? noms.slice(0, 2).join(' · ') + (noms.length > 2 ? ' +' + (noms.length - 2) : '')
                : vide;
        };
        bloc.addEventListener('change', () => setTimeout(majuscule, 0));
        // Les cases posées par du code (fenêtre « Contacter » : projets d'une
        // campagne, projets d'un modèle) n'émettent pas d'événement de leur
        // propre chef — l'appelant émet alors un « change » sur le bloc.
        bloc.majChoix = majuscule;
    });
}
window.addEventListener('DOMContentLoaded', lassoInitChoixCoches);

// Poster une modification et remplacer la SEULE cellule concernée par celle que
// le serveur renvoie. Deux colonnes de ?p=structures s'en servent — les
// étiquettes et les campagnes : la page pèse plusieurs mégaoctets, la recharger
// entière pour un badge de plus ou de moins était hors de proportion, et faisait
// perdre la position de défilement, la page de pagination et la recherche en
// cours. Le repli sans JavaScript reste le formulaire classique.
async function lassoMajCellule(cellule, route, donnees, csrf) {
    const fd = new FormData();
    fd.append('csrf', csrf);
    fd.append('retour', 'json');
    for (const [k, v] of Object.entries(donnees)) fd.append(k, v);
    const data = await fetch(route, { method: 'POST', body: fd })
        .then(r => r.json()).catch(() => null);
    if (!data || !data.ok) {
        // Rechargement différé : la pastille doit rester lisible avant que la
        // page ne revienne à l'état réel de la base.
        lassoToast('L\u2019enregistrement a échoué.', 'err');
        setTimeout(() => location.reload(), 1500);
        return;
    }
    cellule.innerHTML = data.html;
}

// Colonne « Campagnes » de ?p=structures : rattacher la structure à une campagne
// existante, ou l'en retirer, sans quitter la liste. Même mécanique ET même
// champ que les étiquettes (lassoInitTagAjout()) : on cherche à la frappe. La
// liste reste FERMÉE — on rattache à une campagne existante, on n'en crée pas
// d'ici —, d'où la valeur cachée que seule une sélection remplit.
//
// La ROUTE visée est celle du formulaire, pas une adresse écrite ici :
// l'application a deux sortes de campagnes, et la page montre l'une OU l'autre
// colonne selon le module d'où l'on vient (views/_campagne_ajouter_ligne.php).
// Un seul formulaire, un seul écouteur — c'est l'action qui change.
function lassoInitCampagneCellule() {
    const form = document.getElementById('campagne-ajouter-form');
    if (!form) return;
    const route = form.getAttribute('action');
    const champId = form.querySelector('input[name="structure_id"]');
    const wrap = form.querySelector('.campagne-search');
    const saisie = wrap.querySelector('.cat-search-input');
    const choix = wrap.querySelector('.cat-search-val');
    const csrf = () => form.querySelector('input[name="csrf"]').value;
    const nomChoisi = () => {
        const li = wrap.querySelector('.cat-search-list li[data-val="' + choix.value + '"]');
        return li ? li.textContent.trim() : saisie.value.trim();
    };
    const rangerForm = () => {
        form.hidden = true;
        choix.value = '';
        saisie.value = '';
        // Ramené en fin de page : laissé dans une ligne, il serait emporté par
        // un re-rendu de la liste (filtre client, tri) et perdu.
        document.body.appendChild(form);
    };

    function ajouter() {
        const cellule = form.closest('td');
        const id = choix.value;
        if (!cellule || id === '') { return false; }
        const nom = nomChoisi();
        const structureId = cellule.dataset.structure;
        rangerForm();
        // La campagne prend tout de suite sa place, en sourdine, le temps de
        // l'aller-retour : le geste doit produire un effet visible sans attendre.
        const attente = document.createElement('span');
        attente.className = 'badge badge-attente';
        attente.textContent = nom;
        attente.title = 'Enregistrement…';
        cellule.insertBefore(attente, cellule.querySelector('.campagne-ajouter-btn') || null);
        lassoMajCellule(cellule, route, { structure_id: structureId, campagne_id: id }, csrf());
        return true;
    }
    // Choisir dans la liste suffit : le bouton « + » du formulaire reste là pour
    // le clavier et pour le repli sans JavaScript.
    if (window.lassoInitCatSearch) {
        lassoInitCatSearch(wrap, { clearHiddenOnInput: true, onSelect: ajouter });
    }
    form.addEventListener('submit', e => { if (ajouter()) { e.preventDefault(); } });

    document.addEventListener('click', e => {
        const btn = e.target.closest('.campagne-ajouter-btn[data-campagne-structure]');
        if (btn) {
            e.preventDefault();
            e.stopPropagation();          // ne pas déclencher la ligne cliquable
            champId.value = btn.dataset.campagneStructure || '';
            btn.parentElement.appendChild(form);
            form.hidden = false;
            saisie.focus();
            return;
        }
        if (e.target.closest('.campagne-ajouter-annuler')) { e.preventDefault(); rangerForm(); return; }
        const croix = e.target.closest('.btn-tag-x[data-campagne-retirer]');
        if (!croix) return;
        e.preventDefault();
        e.stopPropagation();
        const cellule = croix.closest('td.col-campagnes');
        if (!cellule) return;
        // Retirer une structure d'une campagne DÉTRUIT ce que la ligne portait —
        // une réponse pour le démarchage, tout un dossier pour la recherche de
        // fonds. D'où la confirmation, contrairement au retrait d'une étiquette,
        // qui ne détruit rien.
        //
        // La phrase vient de la cellule (data-retirer-confirme) et non d'ici :
        // les deux sortes de campagnes n'effacent pas la même chose, et c'est
        // celle qui rend la cellule qui sait laquelle. La campagne y est nommée —
        // une ligne peut en porter plusieurs, et l'on clique une croix parmi
        // d'autres.
        if (!confirm(croix.dataset.retirerConfirme || 'Retirer cette structure de la campagne ?')) { return; }
        croix.closest('.badge')?.classList.add('badge-attente');
        lassoMajCellule(cellule, route, {
            structure_id: cellule.dataset.structure,
            campagne_id: croix.dataset.campagneRetirer,
            action: 'retirer',
        }, csrf());
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !form.hidden) rangerForm(); });
}
window.addEventListener('DOMContentLoaded', lassoInitCampagneCellule);

function lassoInitTagAjout() {
    const form = document.getElementById('tag-ajouter-form-liste');
    if (!form) return;
    const champId = form.querySelector('input[name="structure_id"]');
    const saisie = form.querySelector('.cat-search-input');
    const rangerForm = () => {
        form.hidden = true;
        // Ramené en fin de page : laissé dans une ligne, il aurait été emporté
        // par un re-rendu de la liste (filtre client, tri) et perdu.
        document.body.appendChild(form);
    };
    // Attacher une étiquette EXISTANTE tient en deux clics : le « + » de la
    // ligne ouvre la liste (le focus l'affiche entière, voir
    // lassoInitTagSuggest()), et cliquer un nom enregistre. Le bouton « + » du
    // formulaire ne sert plus qu'au cas restant : créer une étiquette qui
    // n'existe pas encore, dont on vient de taper le nom.
    // « tagselected » est l'événement que lassoInitTagSuggest() émet au clic sur
    // une suggestion — le composant de saisie reste générique, c'est ici qu'on
    // décide ce que « choisir une suggestion » veut dire sur cet écran.
    // Ajout et retrait passent par la même mécanique : on poste, et on remplace
    // la SEULE cellule des étiquettes par celle que le serveur renvoie. La page
    // pèse 4 Mo et 79 000 balises ; la recharger entière pour un badge de plus
    // ou de moins était hors de proportion — et faisait perdre la position de
    // défilement, la page de pagination et la recherche en cours.
    // Le repli sans JavaScript reste le formulaire classique (retour=structures).
    const majCellule = (cellule, route, donnees) =>
        lassoMajCellule(cellule, route, donnees, form.querySelector('input[name="csrf"]').value);

    if (saisie) {
        saisie.addEventListener('tagselected', () => {
            const nom = saisie.value.trim();
            if (nom === '') return;
            // La cellule est lue AVANT de ranger le formulaire : rangerForm() le
            // renvoie en fin de page, il n'aurait plus de cellule parente.
            const cellule = form.closest('td');
            // Le formulaire se ferme tout de suite : le clic a fait son office,
            // le laisser ouvert pendant l'enregistrement donne l'impression que
            // rien ne s'est passé. À sa place, l'étiquette choisie s'affiche en
            // attente — elle existera vraiment quand la page reviendra.
            rangerForm();
            if (!cellule) { form.submit(); return; }
            // L'étiquette prend tout de suite sa place, en sourdine, le temps de
            // l'aller-retour : le clic doit produire un effet visible sans
            // attendre la réponse.
            const attente = document.createElement('span');
            attente.className = 'badge badge-attente';
            attente.textContent = nom;
            attente.title = 'Enregistrement…';
            cellule.insertBefore(attente, cellule.querySelector('.tag-ajouter-btn') || null);
            majCellule(cellule, '?p=structure_tag_ajouter', { structure_id: cellule.dataset.structure, nom });
        });
        // Créer une étiquette qui n'existe pas : même chemin, déclenché par
        // l'envoi du formulaire plutôt que par le choix d'une suggestion.
        form.addEventListener('submit', e => {
            const cellule = form.closest('td');
            const nom = saisie.value.trim();
            if (!cellule || nom === '') return;   // sans cellule, envoi classique
            e.preventDefault();
            rangerForm();
            const attente = document.createElement('span');
            attente.className = 'badge badge-attente';
            attente.textContent = nom;
            attente.title = 'Enregistrement…';
            cellule.insertBefore(attente, cellule.querySelector('.tag-ajouter-btn') || null);
            majCellule(cellule, '?p=structure_tag_ajouter', { structure_id: cellule.dataset.structure, nom });
        });
    }
    document.addEventListener('click', e => {
        // Le sélecteur exige data-tag-structure : sans lui, ce gestionnaire
        // répondait aussi au « + » de la fiche structure, qui n'a pas d'id de
        // structure à donner.
        const btn = e.target.closest('.tag-ajouter-btn[data-tag-structure]');
        if (btn) {
            e.preventDefault();
            e.stopPropagation();          // ne pas déclencher la ligne cliquable
            champId.value = btn.dataset.tagStructure || '';
            btn.parentElement.appendChild(form);
            form.hidden = false;
            if (saisie) {
                saisie.value = '';
                saisie.focus();
                // Le champ garde le focus d'une ligne à l'autre (déplacer le
                // formulaire ne le lui retire pas) : focus() est alors sans
                // effet, et la liste de suggestions — ouverte par l'événement
                // focus — ne se rouvrait pas au deuxième « + » cliqué. Un
                // événement input, que lassoInitTagSuggest() écoute aussi, la
                // rouvre à coup sûr et refiltre sur la saisie vide.
                saisie.dispatchEvent(new Event('input'));
            }
            return;
        }
        if (e.target.closest('.tag-ajouter-annuler')) { e.preventDefault(); rangerForm(); }
    });
    // Croix de retrait d'une étiquette, même principe : un seul formulaire pour
    // la page, rempli au clic. L'id de structure n'est PAS répété sur chaque
    // croix — il se lit sur le lien de titre de la ligne, seul endroit où il
    // figure déjà. Sur 5900 étiquettes, l'y recopier coûterait 60 Ko.
    document.addEventListener('click', e => {
        const croix = e.target.closest('.btn-tag-x[data-tag-retirer]');
        if (!croix) return;
        e.preventDefault();
        e.stopPropagation();          // ne pas déclencher la ligne cliquable
        const cellule = croix.closest('td.col-tags');
        if (!cellule) return;
        // Pas de confirmation : détacher une étiquette d'une structure ne
        // détruit rien — l'étiquette existe toujours, et la remettre est un clic
        // sur le « + ». Demander à chaque fois alourdissait un geste de rangement
        // qu'on fait en série. La SUPPRESSION d'une étiquette, elle, reste
        // confirmée (voir lassoInitTagGerer()).
        croix.closest('.badge')?.classList.add('badge-attente');
        majCellule(cellule, '?p=structure_tag_retirer', {
            structure_id: cellule.dataset.structure,
            tag_id: croix.dataset.tagRetirer,
        });
    });
    // Échap referme, comme pour les autres panneaux du site.
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !form.hidden) rangerForm(); });
}
window.addEventListener('DOMContentLoaded', lassoInitTagAjout);

// Renommage / suppression d'une étiquette depuis le filtre « Tags » de
// ?p=structures. Le crayon échange le libellé contre un champ de saisie et se
// change lui-même en enregistrer / supprimer / annuler.
//
// En fetch et non par un formulaire : le panneau de filtre EST un
// <form method="get">, un formulaire POST imbriqué serait du HTML invalide.
// Même procédé que la bascule de statut (lassoInitStatutToggle()).
//
// Le filtre est rendu deux fois sur la page — en-tête de colonne et panneau
// « Filtres » — donc tout passe par des classes et la délégation, jamais par
// des identifiants qui seraient en double.
// Bascule « lecture ↔ édition » d'un bloc de liste : une ligne se lit, un
// crayon la remplace par son formulaire, une croix rend la ligne. Quatre écrans
// la refaisaient à l'identique en JS inline (contacts d'une structure, modèles
// de mailing, boîtes d'expédition, étiquettes) — d'où ce seul endroit.
//
// Annuler REND les valeurs d'ouverture : sans ça, refermer puis rouvrir montrait
// le texte abandonné, et on pouvait croire qu'il avait été enregistré.
//
// opts : { bloc, lecture, edition, ouvrir, annuler } (sélecteurs CSS, le bloc
// servant de racine aux quatre autres), plus deux listes facultatives de
// sélecteurs à masquer/montrer pendant l'édition (masquer/montrer) — les
// étiquettes échangent aussi leurs boutons.
function lassoInitBlocEdition(opts) {
    document.querySelectorAll(opts.bloc).forEach(function (bloc) {
        const lecture = bloc.querySelector(opts.lecture);
        const edition = bloc.querySelector(opts.edition);
        const ouvrir = bloc.querySelector(opts.ouvrir);
        if (!lecture || !edition || !ouvrir) return;
        const champs = edition.querySelectorAll('input:not([type=hidden]), select, textarea');
        const origine = Array.prototype.map.call(champs, c => c.value);
        const bascule = function (enEdition) {
            lecture.hidden = enEdition;
            edition.hidden = !enEdition;
            (opts.masquer || []).forEach(sel => {
                const el = bloc.querySelector(sel);
                if (el) el.hidden = enEdition;
            });
            (opts.montrer || []).forEach(sel => {
                const el = bloc.querySelector(sel);
                if (el) el.hidden = !enEdition;
            });
        };
        ouvrir.addEventListener('click', function () {
            bascule(true);
            if (champs.length) {
                champs[0].focus();
                champs[0].select();
            }
        });
        bloc.querySelectorAll(opts.annuler).forEach(function (btn) {
            btn.addEventListener('click', function () {
                champs.forEach((c, i) => { c.value = origine[i]; });
                bascule(false);
            });
        });
    });
}

// Bascule « lecture ↔ édition » d'une LIGNE de tableau. Même geste que
// lassoInitBlocEdition() ci-dessus, mais une ligne n'a pas un conteneur par
// état : ses deux jeux d'éléments sont répartis dans ses cellules, l'un lu
// (.<prefixe>-disp), l'autre saisi (.<prefixe>-editable). Le crayon les
// échange, et la croix referme sans rien enregistrer.
//
// Par délégation sur la racine : une ligne ajoutée après coup marche sans
// qu'on repose d'écouteur — c'est ce qui manquait à ?p=utilisateurs avant que ses
// lignes ne s'insèrent sans recharger.
//
// opts : { prefixe, apres } — « apres(tr) » sert aux écrans qui ont un geste
// de plus à l'ouverture (placer le curseur, rafraîchir un champ lié).
//
// La ligne de prestation de ?p=evenement fait la même chose avec son propre
// script : elle pourra adopter celui-ci.
function lassoInitLigneEdition(racineSelector, opts) {
    const racine = document.querySelector(racineSelector);
    if (!racine) return;
    const prefixe = opts.prefixe;
    const bascule = (tr, edition) => {
        tr.querySelectorAll('.' + prefixe + '-disp').forEach(el => { el.hidden = edition; });
        tr.querySelectorAll('.' + prefixe + '-editable').forEach(el => { el.hidden = !edition; });
        const crayon = tr.querySelector('.' + prefixe + '-edit-btn');
        if (crayon) crayon.hidden = edition;
    };
    racine.addEventListener('click', ev => {
        const btn = ev.target.closest('.' + prefixe + '-edit-btn');
        if (btn) {
            const tr = btn.closest('tr');
            bascule(tr, true);
            const champ = tr.querySelector('.' + prefixe + '-editable:not([hidden])');
            if (champ && champ.focus) champ.focus();
            if (opts.apres) opts.apres(tr);
            return;
        }
        // Annuler : referme la ligne sans rien enregistrer. Les champs gardent
        // ce qui y a été tapé — la page n'est pas rechargée —, mais rien n'est
        // parti ; quitter pour de bon se fait en rechargeant, comme partout.
        const annul = ev.target.closest('.' + prefixe + '-annuler-btn');
        if (annul) bascule(annul.closest('tr'), false);
    });
}

function lassoInitTagGerer() {
    const csrfInput = document.querySelector('input[name="csrf"]');

    function basculer(bloc, edition) {
        bloc.querySelector('.tag-gerer-nom').hidden = !edition;
        bloc.querySelector('.tag-gerer-crayon').hidden = edition;
        bloc.querySelector('.tag-gerer-ok').hidden = !edition;
        bloc.querySelector('.tag-gerer-suppr').hidden = !edition;
        bloc.querySelector('.tag-gerer-annuler').hidden = !edition;
        // Le libellé cède la place au champ, il ne se dédouble pas.
        bloc.closest('.col-filter-opt').querySelector('label').hidden = edition;
    }

    async function envoyer(bloc, donnees) {
        if (!csrfInput) return;
        const fd = new FormData();
        fd.append('csrf', csrfInput.value);
        fd.append('id', bloc.dataset.tag);
        for (const [k, v] of Object.entries(donnees)) fd.append(k, v);
        const data = await fetch('?p=structure_tag_gerer', { method: 'POST', body: fd })
            .then(r => r.json()).catch(() => null);
        if (!data || !data.ok) {
            lassoToast((data && data.erreur) || 'L\u2019opération a échoué.', 'err');
            return;
        }
        // Rechargement plutôt que mise à jour sur place : le nom d'une étiquette
        // se lit aussi sur chaque ligne du tableau et dans les pastilles de
        // filtres actifs — les rafraîchir un à un laisserait le reste périmé.
        location.reload();
    }

    document.addEventListener('click', e => {
        const btn = e.target.closest('.tag-gerer-btn');
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        const bloc = btn.closest('.tag-gerer');
        const champ = bloc.querySelector('.tag-gerer-nom');
        if (btn.classList.contains('tag-gerer-crayon')) {
            basculer(bloc, true);
            champ.focus();
            champ.select();
            return;
        }
        if (btn.classList.contains('tag-gerer-annuler')) {
            champ.value = champ.defaultValue;
            basculer(bloc, false);
            return;
        }
        if (btn.classList.contains('tag-gerer-ok')) {
            const nom = champ.value.trim();
            if (nom === '' || nom === champ.defaultValue) { basculer(bloc, false); return; }
            envoyer(bloc, { action: 'renommer', nom });
            return;
        }
        if (btn.classList.contains('tag-gerer-suppr')) {
            const nb = parseInt(bloc.dataset.nb, 10) || 0;
            const portee = nb === 0
                ? 'Aucune structure ne la porte.'
                : nb + (nb > 1 ? ' structures la portent' : ' structure la porte') + ' et la perdront\u00A0; aucune fiche n\u2019est supprimée.';
            if (!confirm('Supprimer définitivement le tag « ' + champ.defaultValue + ' » ?\n\n' + portee)) return;
            envoyer(bloc, { action: 'supprimer' });
        }
    });

    document.addEventListener('keydown', e => {
        const champ = e.target.closest('.tag-gerer-nom');
        if (!champ) return;
        // Entrée validerait le <form method="get"> du panneau de filtre, donc
        // relancerait un filtrage au lieu d'enregistrer le nom.
        if (e.key === 'Enter') {
            e.preventDefault();
            champ.closest('.tag-gerer').querySelector('.tag-gerer-ok').click();
        }
        if (e.key === 'Escape') {
            e.preventDefault();
            champ.closest('.tag-gerer').querySelector('.tag-gerer-annuler').click();
        }
    });
}
window.addEventListener('DOMContentLoaded', lassoInitTagGerer);

// Photo d'un justificatif prise au téléphone (?p=piece_form). Le navigateur la
// RÉDUIT avant l'envoi : 1600px sur le plus grand côté, JPEG qualité 80 — de 3
// à 5 Mo on tombe à 200-400 Ko, et un ticket de caisse y reste parfaitement
// lisible, petites lignes comprises. Sans cette réduction, dix ans d'archivage
// légal pèseraient dans chaque sauvegarde complète, sur un hébergement
// mutualisé.
//
// Le résultat part en data URI dans un champ caché, pas dans le <input file> :
// c'est le même procédé que le recadrage d'avatar, et le serveur le revalide
// exactement comme un fichier reçu (piece_photo_enregistrer()) — ce qui arrive
// d'un navigateur n'est jamais une preuve.
const LASSO_PHOTO_COTE = 1600;
const LASSO_PHOTO_QUALITE = 0.8;

// Réduit une source déjà chargée (image ou vidéo) et rend son data URI.
// ⚠️ Jamais d'AGRANDISSEMENT : une image déjà petite reste telle quelle,
// l'étirer n'ajouterait aucune information et ne ferait qu'alourdir.
function lassoPhotoReduire(source, largeur, hauteur) {
    const ratio = Math.min(1, LASSO_PHOTO_COTE / Math.max(largeur, hauteur));
    const toile = document.createElement('canvas');
    toile.width = Math.round(largeur * ratio);
    toile.height = Math.round(hauteur * ratio);
    toile.getContext('2d').drawImage(source, 0, 0, toile.width, toile.height);
    return toile.toDataURL('image/jpeg', LASSO_PHOTO_QUALITE);
}

function lassoPhotoPiece(racine = document) {
    racine.querySelectorAll('[data-photo-piece]').forEach(input => {
        const cible = document.querySelector(input.dataset.photoPiece);
        if (!cible) return;
        const apercu = document.getElementById('piece-photo-apercu');
        const img = document.getElementById('piece-photo-img');
        const retirer = document.getElementById('piece-photo-retirer');

        const poser = (dataUri) => {
            cible.value = dataUri;
            if (img && apercu) { img.src = dataUri; apercu.hidden = false; }
        };
        const vider = () => {
            cible.value = '';
            input.value = '';
            if (apercu) apercu.hidden = true;
            if (img) img.removeAttribute('src');
        };
        if (retirer) retirer.addEventListener('click', vider);

        input.addEventListener('change', () => {
            const f = input.files && input.files[0];
            if (!f) { vider(); return; }
            const lecteur = new FileReader();
            lecteur.onload = () => {
                const source = new Image();
                source.onload = () => poser(lassoPhotoReduire(source, source.width, source.height));
                source.src = lecteur.result;
            };
            lecteur.readAsDataURL(f);
        });

        lassoCameraPiece(input, poser);
    });
}

// La prise de vue DANS la page, par l'API caméra du navigateur.
//
// Pourquoi : sur un téléphone, `capture="environment"` sur un champ de fichier
// ouvre l'appareil photo — c'est parfait. Sur un ORDINATEUR, le même champ
// n'ouvre qu'un explorateur de fichiers, et « photographier le ticket » ne
// photographiait rien du tout. getUserMedia couvre les deux, et sans aucune
// bibliothèque : un flux vidéo, une toile, et la même réduction qu'ailleurs.
//
// Le bouton naît CACHÉ et ce script le montre : là où l'API n'existe pas
// (vieux navigateur, page servie en clair — elle exige un contexte sûr), le
// champ de fichier reste la seule porte, et il marche. Un bouton mort vaudrait
// moins que pas de bouton.
//
// ⚠️ Le flux est COUPÉ dès qu'on a l'image ou qu'on renonce, et aussi quand on
// quitte la page. Sans cela la lampe de la caméra reste allumée sur un
// formulaire qu'on a cessé de regarder — et c'est le genre de détail qui fait
// qu'on n'ose plus cliquer sur le bouton.
function lassoCameraPiece(inputFichier, poser) {
    const ouvrir = document.getElementById('piece-photo-ouvrir');
    const panneau = document.getElementById('piece-camera');
    const flux = document.getElementById('piece-camera-flux');
    const prendre = document.getElementById('piece-camera-prendre');
    const fermer = document.getElementById('piece-camera-fermer');
    const err = document.getElementById('piece-camera-err');
    if (!ouvrir || !panneau || !flux || !navigator.mediaDevices?.getUserMedia) {
        return; // le champ de fichier reste la porte
    }

    let courant = null;
    const couper = () => {
        if (courant) { courant.getTracks().forEach(t => t.stop()); courant = null; }
        flux.srcObject = null;
        panneau.hidden = true;
        ouvrir.hidden = false;
    };

    ouvrir.hidden = false;
    // Le champ « appareil photo du téléphone » n'a plus lieu d'être : le
    // bouton fait mieux, et deux portes pour le même geste se discutent.
    inputFichier.hidden = true;

    ouvrir.addEventListener('click', async () => {
        if (err) { err.hidden = true; err.textContent = ''; }
        inputFichier.hidden = true;
        try {
            // facingMode « environment » : la caméra arrière sur un téléphone,
            // la seule disponible sur un ordinateur. On photographie un
            // papier posé devant soi, pas son propre visage.
            courant = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment', width: { ideal: 1920 } },
                audio: false,
            });
        } catch (e) {
            // Refus, caméra occupée, pas de caméra : on le DIT, et le champ de
            // fichier revient — se taire laisserait croire à une panne.
            // ⚠️ Le PANNEAU reste fermé : ouvrir un cadre vidéo noir et un
            // bouton « Capturer » au-dessus du message dirait le contraire de
            // ce que le message annonce.
            if (err) {
                err.textContent = e && e.name === 'NotAllowedError'
                    ? "Accès à la caméra refusé. Vous pouvez joindre un fichier à la place."
                    : "Aucune caméra disponible. Vous pouvez joindre un fichier à la place.";
                err.hidden = false;
            }
            inputFichier.hidden = false;
            return;
        }
        flux.srcObject = courant;
        await flux.play().catch(() => {});
        panneau.hidden = false;
        ouvrir.hidden = true;
    });

    prendre?.addEventListener('click', () => {
        if (!flux.videoWidth) { return; }
        poser(lassoPhotoReduire(flux, flux.videoWidth, flux.videoHeight));
        couper();
    });
    fermer?.addEventListener('click', couper);
    window.addEventListener('pagehide', couper);
}
window.addEventListener('DOMContentLoaded', () => lassoPhotoPiece());

// ---------------------------------------------------------------------------
//  Recadrage d'image — le noyau commun aux deux écrans qui recadrent.
//
//  La photo d'un employé (?p=employe) et l'icône d'un projet (?p=projets)
//  montent Cropper.js différemment : la première ouvre une zone sous le champ,
//  la seconde une fenêtre avec ses propres commandes. Ce qui ne DOIT pas
//  différer, en revanche, c'est la façon de cadrer et la vignette produite —
//  et c'était écrit deux fois. Passer la vignette à 512 px ou au WebP, c'était
//  deux endroits à trouver, dont un qu'on oublie.
//
//  Ces deux fonctions ne touchent pas à l'interface : chaque écran garde la
//  sienne, qui n'a rien à voir avec l'autre.
// ---------------------------------------------------------------------------

// Les options de cadrage. aspectRatio 1 : les deux cibles sont carrées (la
// pastille d'un employé est ronde, l'icône d'un projet est un carré arrondi).
// viewMode 1 empêche de sortir le cadre de l'image.
const LASSO_RECADRAGE_OPTIONS = { aspectRatio: 1, viewMode: 1, autoCropArea: 1, background: false };

// Ouvre un recadrage sur le fichier choisi. Rend une promesse qui donne le
// Cropper prêt, ou null si rien n'a été choisi / si la bibliothèque manque.
function lassoRecadrageOuvrir(fichierInput, img, avant) {
    const f = fichierInput.files && fichierInput.files[0];
    if (!f || typeof Cropper === 'undefined') { return Promise.resolve(null); }
    return new Promise(resolve => {
        const lecteur = new FileReader();
        lecteur.onload = e => {
            img.src = e.target.result;
            if (avant) { avant(); }
            resolve(new Cropper(img, LASSO_RECADRAGE_OPTIONS));
        };
        lecteur.readAsDataURL(f);
    });
}

// La vignette envoyée au serveur, en data URI. 256 px : deux fois la plus
// grande taille d'affichage, de quoi rester net sur un écran haute densité
// sans envoyer la photo d'origine. JPEG 0.85 : quelques dizaines de Ko.
// ⚠️ Le serveur revalide ce qu'il reçoit (avatar_photo_enregistrer()) : ces
// valeurs décident du poids, jamais de ce qui est accepté.
function lassoRecadrageVignette(cropper) {
    if (!cropper) { return ''; }
    const toile = cropper.getCroppedCanvas({ width: 256, height: 256, imageSmoothingQuality: 'high' });
    return toile ? toile.toDataURL('image/jpeg', 0.85) : '';
}
