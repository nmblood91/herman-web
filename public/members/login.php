<?php
// Starts sign-in: sends the customer to Shopify's login page.

declare(strict_types=1);
require __DIR__ . '/lib.php';

$return = safe_return($_GET['return'] ?? '/guide/');

if (current_member()) redirect($return);
if (!gate_configured()) locked_page($return, 'not-configured');

try {
    $ep = endpoints();
} catch (Throwable $e) {
    log_gate('discovery failed: ' . $e->getMessage());
    locked_page($return, 'error');
}

$state = b64url(random_bytes(24));
$nonce = b64url(random_bytes(24));
$verifier = b64url(random_bytes(48));
$challenge = b64url(hash('sha256', $verifier, true));

// Carried through the round trip in a signed, short-lived cookie.
set_cookie(LOGIN_COOKIE, sign([
    'state' => $state,
    'verifier' => $verifier,
    'return' => $return,
    'exp' => time() + 600,
]), time() + 600);

$c = herman_config();
redirect($ep['authorize'] . '?' . http_build_query([
    'client_id' => $c['client_id'],
    'response_type' => 'code',
    'redirect_uri' => callback_url(),
    'scope' => 'openid email customer-account-api:full',
    'state' => $state,
    'nonce' => $nonce,
    'code_challenge' => $challenge,
    'code_challenge_method' => 'S256',
]));
