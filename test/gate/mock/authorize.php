<?php
// Stand-in for Shopify's authorize endpoint. Signs the "customer" straight
// in and redirects back. Which kind of customer is picked by the
// mock_scenario cookie: owner, none, cancelled, title, deny.
$scenario = $_COOKIE['mock_scenario'] ?? 'owner';
$redirect = $_GET['redirect_uri'] ?? '';
$state = $_GET['state'] ?? '';
if ($scenario === 'deny') {
    header('Location: ' . $redirect . '?' . http_build_query(['error' => 'access_denied', 'state' => $state]));
    exit;
}
if (($_GET['code_challenge_method'] ?? '') !== 'S256' || empty($_GET['code_challenge']) || ($_GET['client_id'] ?? '') !== 'test-client') {
    http_response_code(400);
    exit('bad authorize request');
}
$code = base64_encode(json_encode(['scenario' => $scenario, 'challenge' => $_GET['code_challenge'], 'redirect' => $redirect]));
header('Location: ' . $redirect . '?' . http_build_query(['code' => $code, 'state' => $state]));
