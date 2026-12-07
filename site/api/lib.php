<?php
// Shared helpers for the naming API on shared hosting (DreamHost).
// The API key lives OUTSIDE the web root, in ~/.<env_slug>.env (env_slug from prompt.json):
//   ANTHROPIC_API_KEY=...
//   DAILY_LIMIT=400        (optional; drafts allowed per day, all users combined)
const GENDER = ['m' => 'masculine', 'f' => 'feminine', 'n' => 'neuter'];

// The folder holding ~/.<env_slug>.env: the nearest folder above api/ that has the file, so a
// site can sit at ~/<domain>/<site>/ or deeper (~/<domain>/naming/<site>/). Without the file,
// ~/<domain>/<site>/api -> ~ as before.
function home_dir() {
    static $home = null;
    if ($home === null) {
        $home = dirname(__DIR__, 3);
        for ($d = dirname(__DIR__, 2), $i = 0; $i < 4 && $d !== dirname($d); $d = dirname($d), $i++) {
            if (is_file($d . '/.' . slug() . '.env')) { $home = $d; break; }
        }
    }
    return $home;
}
function slug() { return preg_replace('/[^a-z0-9_-]/', '', prompt_cfg()['env_slug'] ?? 'microbe-naming'); }

function config() {
    static $cfg = null;
    if ($cfg === null) {
        $cfg = [];
        $f = home_dir() . '/.' . slug() . '.env';
        if (is_readable($f)) {
            foreach (file($f, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
                if ($line[0] === '#' || strpos($line, '=') === false) continue;
                [$k, $v] = explode('=', $line, 2);
                $cfg[trim($k)] = trim(trim($v), "'\"");
            }
        }
    }
    return $cfg;
}

function prompt_cfg() { return json_decode(file_get_contents(__DIR__ . '/prompt.json'), true); }

function send_json($code, $obj) {
    http_response_code($code);
    header('Content-Type: application/json');
    header('Cache-Control: no-store');
    echo json_encode($obj, JSON_UNESCAPED_UNICODE);
    exit;
}

// count one draft against today's limit; false when the limit is reached
function take_quota() {
    $limit = (int)(config()['DAILY_LIMIT'] ?? 400);
    $dir = home_dir() . '/.' . slug() . '-usage';
    if (!is_dir($dir)) mkdir($dir, 0700);
    $fh = fopen($dir . '/' . gmdate('Y-m-d'), 'c+');
    flock($fh, LOCK_EX);
    $n = (int)stream_get_contents($fh);
    $ok = $n < $limit;
    if ($ok) { ftruncate($fh, 0); rewind($fh); fwrite($fh, (string)($n + 1)); }
    flock($fh, LOCK_UN); fclose($fh);
    return $ok;
}

// strings only, length-capped, so the endpoint can only be used for name drafting
function clean($v, $max = 300) {
    return is_scalar($v) ? mb_substr(trim((string)$v), 0, $max) : '';
}

// Keep in step with prompt_for() in naming_api.py
function build_prompt($n) {
    $lang = prompt_cfg()['language'] ?? 'local-language';
    $g = fn($k, $max = 300) => clean($n[$k] ?? '', $max);
    $syl = fn($k) => $g($k) !== '' ? ' (' . $g($k) . ')' : '';
    $L = ['Proposed name: ' . $g('name', 80) . ' ' . $g('rank', 40),
          'Genus gender: ' . (GENDER[$g('gender')] ?? ($g('gender') ?: 'unknown'))];
    $end = fn($k) => $g($k . '_ending') !== '' ? ', + ending -' . $g($k . '_ending') . ' (' . $g($k . '_ending_meaning') . ')' : ', used without an ending';
    $genus = explode(' ', $g('name', 80))[0];
    if ($g('genus_word') !== '')
        $L[] = "Genus built from $lang '" . $g('genus_word') . "'" . $syl('genus_syl') . ", meaning '" . $g('genus_meaning') . "'" . $end('genus');
    elseif (str_contains($g('rank', 40), 'gen. nov.'))
        $L[] = "Genus $genus is new; no source word is recorded for it. Work out its etymology from the name as written (as $lang where it looks like a $lang word).";
    else {
        $L[] = 'Genus already named' . ($g('genus_name', 80) !== '' ? ': ' . $g('genus_name', 80) : '') . '; only the species is new.';
        if ($g('genus_etym', 600) !== '') $L[] = 'Published etymology of the genus: ' . $g('genus_etym', 600);
    }
    $L[] = "Species epithet built from $lang '" . $g('species_word') . "'" . $syl('species_syl') . ", meaning '" . $g('species_meaning') . "'" . $end('species');
    if ($g('edited') !== '') $L[] = 'The spelling was edited by hand; base the etymology on the proposed name exactly as written.';
    if ($g('higher_taxa') !== '') $L[] = 'New higher taxa formed from the genus: ' . $g('higher_taxa');
    if ($g('context', 8000) !== '') $L[] = "About this microbe (its 2-page workshop sheet, for context: use it to understand what the name refers to and to choose glosses; don't add facts about the microbe to the etymology):\n" . $g('context', 8000);
    if ($g('notes', 1500) !== '') $L[] = "Notes from the workshop about this name (use them for the meanings, word origins and dialect; they take priority over your own guesses):\n" . $g('notes', 1500);
    return implode("\n", $L);
}
