<?php
// Stand-in for Shopify's token endpoint: checks client auth and PKCE.
header('Content-Type: application/json');
$fail = function (string $why) { http_response_code(400); echo json_encode(['error' => $why]); exit; };
if ((getallheaders()['Authorization'] ?? '') !== 'Basic ' . base64_encode('test-client:test-secret')) $fail('client auth');
$code = json_decode(base64_decode($_POST['code'] ?? ''), true);
if (!$code) $fail('code');
$challenge = rtrim(strtr(base64_encode(hash('sha256', $_POST['code_verifier'] ?? '', true)), '+/', '-_'), '=');
if (!hash_equals($code['challenge'], $challenge)) $fail('pkce');
if (($_POST['redirect_uri'] ?? '') !== $code['redirect']) $fail('redirect_uri');
echo json_encode(['access_token' => 'tok-' . $code['scenario'], 'token_type' => 'Bearer', 'expires_in' => 3600]);
