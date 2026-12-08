<?php
// Hands a paid file to a signed-in owner whose kit includes it.
// /members/download.php?id=<download id>
//
// Which files exist and which kits get them comes from src/data/downloads.ts,
// copied into the config at build time. The files themselves live in
// /_files/ on the server (uploaded by hand, never served directly), so the
// visitor only ever names an id, never a path.

declare(strict_types=1);
require __DIR__ . '/lib.php';

$id = (string) ($_GET['id'] ?? '');
$entry = herman_config()['downloads'][$id] ?? null;

function not_found(): never
{
    http_response_code(404);
    readfile(__DIR__ . '/../404.html');
    exit;
}

if (!preg_match('/^[a-z0-9-]{1,64}$/', $id) || !$entry) not_found();

if (!current_member()) {
    locked_page('/downloads/');
}
if (!array_intersect($entry['kits'], member_kits())) {
    redirect('/downloads/?denied=' . rawurlencode($id));
}

$name = basename((string) $entry['file']);
$path = __DIR__ . '/../_files/' . $name;
if ($name === '' || !is_file($path)) {
    log_gate("download '$id': file _files/$name is missing on the server");
    redirect('/downloads/?missing=' . rawurlencode($id));
}

while (ob_get_level()) ob_end_clean(); // stream big files without buffering them
header('Content-Type: application/octet-stream');
header('Content-Disposition: attachment; filename="' . $name . '"');
header('Content-Length: ' . filesize($path));
header('Cache-Control: private, no-store');
header('X-Content-Type-Options: nosniff');
readfile($path);
