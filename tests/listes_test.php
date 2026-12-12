<?php
// Filtres mémorisés et tri des listes (lib/helpers/listes.php). Lancement :
// php tests/listes_test.php
//
// Ce que ce test protège : le tri portait sa direction dans `sens`, nom déjà
// pris sur ?p=compta_ecritures par le filtre crédit/débit, un TABLEAU. Filtrer
// les écritures par sens écrivait « Array to string conversion » au journal
// d'erreurs à chaque page, et cliquer un en-tête de tri perdait le filtre.
// Tout avertissement PHP est ici un échec.

declare(strict_types=1);

$tmp = sys_get_temp_dir() . '/lasso_listes_' . bin2hex(random_bytes(6)) . '.sqlite';
define('APP_DB_PATH', $tmp);

require_once __DIR__ . '/../lib/config.php';
require_once __DIR__ . '/../lib/db.php';
require_once __DIR__ . '/../lib/helpers.php';
require_once __DIR__ . '/_outils.php';

$avertissements = [];
set_error_handler(function (int $no, string $msg) use (&$avertissements): bool {
    $avertissements[] = $msg;
    return true;
});
$_SESSION = [];

echo "1) filtre_persistant() ne garde que des valeurs simples\n";
$_GET = ['vue' => ['duo']];
check('un tableau en GET rend la valeur par défaut', 'liste', filtre_persistant('vue', 't_vue', 'liste'));
check('…et n\'est pas mémorisé', false, isset($_SESSION['t_vue']));
$_GET = [];
$_SESSION['t_vue'] = ['duo'];
check('un tableau déjà en session rend la valeur par défaut', 'liste', filtre_persistant('vue', 't_vue', 'liste'));
$_GET = ['vue' => 'duo'];
check('une valeur simple passe et se mémorise', 'duo', filtre_persistant('vue', 't_vue', 'liste'));
$_GET = [];
check('…et revient de la session', 'duo', filtre_persistant('vue', 't_vue', 'liste'));

echo "2) Le tri et le filtre « sens » des écritures cohabitent\n";
$colonnes = ['date' => 'e.date_op', 'montant' => 'e.montant'];
$_GET = ['sens' => ['debit'], 'sens_set' => '1', 'tri' => 'montant', 'ordre' => 'desc'];
$tri = tri_colonne('t_ecr', $colonnes);
check('la direction du tri se lit dans « ordre »', 'desc', $tri['sens']);
check('…et donne l\'ORDER BY attendu', ' ORDER BY e.montant DESC', $tri['sql']);
check('le filtre « sens » reste un filtre', ['debit'], filtre_coche('sens', 't_ecr_filtre_sens', ['credit', 'debit']));
$_GET = [];
$html = tri_entete_html('compta_ecritures', 'date', 'Date', $tri, ['sens' => ['debit'], 'sens_set' => 1]);
$q = [];
parse_str(html_entity_decode((string) (preg_match('/href="\?([^"]*)"/', $html, $m) ? $m[1] : '')), $q);
check('le lien de tri emporte le filtre « sens »', ['debit'], $q['sens'] ?? null);
check('…et sa propre direction', 'asc', $q['ordre'] ?? null);

restore_error_handler();
check('aucun avertissement PHP', [], $avertissements);

@unlink($tmp);
foreach (['-wal', '-shm'] as $suf) { @unlink($tmp . $suf); }

echo "\n$tests tests, $fails échec(s)\n";
exit($fails > 0 ? 1 : 0);
