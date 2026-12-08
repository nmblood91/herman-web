<?php
// Lets the static pages show "signed in" / "sign in" without exposing anything.
declare(strict_types=1);
require __DIR__ . '/lib.php';

header('Content-Type: application/json');
header('Cache-Control: private, no-store');
echo json_encode(['owner' => current_member() !== null, 'configured' => gate_configured()]);
