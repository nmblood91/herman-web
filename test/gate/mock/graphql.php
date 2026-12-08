<?php
// Stand-in for the Customer Account API: orders for each test customer.
header('Content-Type: application/json');
$herman = 'gid://shopify/Product/111';
$other = 'gid://shopify/Product/999';
$order = fn(string $pid, ?string $cancelled = null, string $status = 'PAID', string $title = 'Something') => [
    'cancelledAt' => $cancelled, 'financialStatus' => $status,
    'lineItems' => ['nodes' => [['productId' => $pid, 'title' => $title]]],
];
$orders = match (getallheaders()['Authorization'] ?? '') {
    'tok-owner' => [$order($other), $order($herman)],
    'tok-none' => [$order($other)],
    'tok-cancelled' => [$order($herman, '2026-01-01T00:00:00Z'), $order($herman, null, 'REFUNDED')],
    'tok-title' => [$order('gid://shopify/Product/222', null, 'PAID', 'Herman Pre-Wired Kit')],
    default => null,
};
if ($orders === null) { http_response_code(401); echo json_encode(['errors' => [['message' => 'unauthorized']]]); exit; }
echo json_encode(['data' => ['customer' => ['id' => 'gid://shopify/Customer/1', 'orders' => ['nodes' => $orders]]]]);
