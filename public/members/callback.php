<?php
// Shopify sends the customer back here after they sign in. Exchange the code
// for a token, look at their orders, and let them in if one is for a Herman
// kit. The token is used once and thrown away: only the signed "owner"
// cookie is kept, in the customer's browser.

declare(strict_types=1);
require __DIR__ . '/lib.php';

$login = verify($_COOKIE[LOGIN_COOKIE] ?? null);
clear_cookie(LOGIN_COOKIE);
$return = safe_return($login['return'] ?? '/guide/');

if (isset($_GET['error'])) {
    // The customer cancelled, or Shopify refused.
    log_gate('authorize error: ' . (string) $_GET['error']);
    locked_page($return, 'cancelled');
}
if (!$login || !hash_equals((string) $login['state'], (string) ($_GET['state'] ?? '')) || empty($_GET['code'])) {
    locked_page($return, 'expired');
}

$c = herman_config();

try {
    $ep = endpoints();
    $token = http_json('POST', $ep['token'], [
        'Content-Type: application/x-www-form-urlencoded',
        'Authorization: Basic ' . base64_encode($c['client_id'] . ':' . $c['client_secret']),
    ], http_build_query([
        'grant_type' => 'authorization_code',
        'client_id' => $c['client_id'],
        'redirect_uri' => callback_url(),
        'code' => (string) $_GET['code'],
        'code_verifier' => $login['verifier'],
    ]));
    $access = (string) ($token['access_token'] ?? '');
    if ($access === '') throw new RuntimeException('no access_token in token response');

    $query = 'query { customer { id orders(first: 50) { nodes { cancelledAt financialStatus '
        . 'lineItems(first: 50) { nodes { productId title } } } } } }';
    $result = http_json('POST', $ep['graphql'], [
        'Content-Type: application/json',
        'Authorization: ' . $access,
    ], json_encode(['query' => $query]));
    if (!empty($result['errors'])) throw new RuntimeException('graphql: ' . json_encode($result['errors']));
} catch (Throwable $e) {
    log_gate('sign-in failed: ' . $e->getMessage());
    locked_page($return, 'error');
}

$customer = $result['data']['customer'] ?? null;
if (!$customer) locked_page($return, 'error');

// Which kits does this customer own? Each kit is matched by Shopify product
// id (gid://shopify/Product/…) or by exact product title.
$kits = [];
foreach ($customer['orders']['nodes'] ?? [] as $order) {
    if (!empty($order['cancelledAt'])) continue;
    if (in_array($order['financialStatus'] ?? '', ['REFUNDED', 'VOIDED'], true)) continue;
    foreach ($order['lineItems']['nodes'] ?? [] as $item) {
        $kit = kit_for_item((string) ($item['productId'] ?? ''), (string) ($item['title'] ?? ''));
        if ($kit !== null) $kits[$kit] = true;
    }
}

if (!$kits) locked_page($return, 'no-order');

set_cookie(MEMBER_COOKIE, sign([
    'cid' => hash('sha256', (string) $customer['id']), // not the id itself; nothing to identify them by
    'kits' => array_keys($kits),
    'exp' => time() + MEMBER_DAYS * 86400,
]), time() + MEMBER_DAYS * 86400);
redirect($return);
