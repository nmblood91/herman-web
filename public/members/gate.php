<?php
// Serves a locked guide step to a signed-in owner. Apache rewrites
// /guide/<track>/<step>/ here (see /.htaccess); the step pages themselves
// live in /_members/, which Apache refuses to serve directly.

declare(strict_types=1);
require __DIR__ . '/lib.php';

$track = (string) ($_GET['track'] ?? '');
$step = (string) ($_GET['step'] ?? '');
if (!preg_match('/^[a-z0-9-]{1,64}$/', $track) || !preg_match('/^[a-z0-9-]{1,80}$/', $step)) {
    http_response_code(404);
    readfile(__DIR__ . '/../404.html');
    exit;
}

$path = "/guide/$track/$step/";
$file = __DIR__ . "/../_members/guide/$track/$step/index.html";
if (!is_file($file)) {
    http_response_code(404);
    readfile(__DIR__ . '/../404.html');
    exit;
}

if (!current_member()) {
    locked_page($path);
}

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: private, no-store');
header('X-Robots-Tag: noindex');
readfile($file);
