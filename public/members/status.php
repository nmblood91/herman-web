<?php
// Lets the static pages show "signed in" / "sign in", and which kits'
// downloads to offer, without exposing anything else.
declare(strict_types=1);
require __DIR__ . '/lib.php';

header('Content-Type: application/json');
header('Cache-Control: private, no-store');
$member = current_member();
echo json_encode([
    'owner' => $member !== null,
    'kits' => $member['kits'] ?? [],
    'configured' => gate_configured(),
]);
