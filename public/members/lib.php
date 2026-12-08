<?php
// Shared code for the guide's sign-in gate. Customers sign in with their
// Shopify customer account (Customer Account API, OAuth 2.0 + PKCE); the gate
// checks they have an order for a Herman kit, then keeps them signed in with
// a signed cookie. No PHP sessions, so nothing depends on the host's session
// garbage collection, and no customer data is stored on the server.

declare(strict_types=1);

const MEMBER_COOKIE = 'herman_owner';
const LOGIN_COOKIE = 'herman_login';
const MEMBER_DAYS = 30;

function herman_config(): array
{
    static $config = null;
    if ($config === null) {
        $file = __DIR__ . '/../_private/config.php';
        $config = is_file($file) ? require $file : [];
    }
    return $config;
}

function gate_configured(): bool
{
    $c = herman_config();
    return !empty($c['shop_domain']) && !empty($c['client_id']) && !empty($c['client_secret'])
        && !empty($c['site_url']) && !empty(array_filter($c['kits'] ?? []));
}

// The kit (e.g. "diy", "prewired") a purchased line item belongs to, or null.
function kit_for_item(string $productId, string $title): ?string
{
    $title = mb_strtolower(trim($title));
    foreach (herman_config()['kits'] ?? [] as $kit => $products) {
        foreach ($products as $p) {
            if (str_starts_with($p, 'gid://') ? $p === $productId : mb_strtolower($p) === $title) return $kit;
        }
    }
    return null;
}

function member_kits(): array
{
    return current_member()['kits'] ?? [];
}

function cookie_secret(): string
{
    $c = herman_config();
    return $c['cookie_secret'] ?? hash('sha256', 'herman-guide|' . ($c['client_secret'] ?? ''));
}

function b64url(string $s): string
{
    return rtrim(strtr(base64_encode($s), '+/', '-_'), '=');
}

function b64url_decode(string $s): string
{
    return (string) base64_decode(strtr($s, '-_', '+/'));
}

// A value plus an HMAC, so the browser can carry it but not forge or alter it.
function sign(array $data): string
{
    $body = b64url(json_encode($data));
    return $body . '.' . b64url(hash_hmac('sha256', $body, cookie_secret(), true));
}

function verify(?string $token): ?array
{
    if (!$token || !str_contains($token, '.')) return null;
    [$body, $mac] = explode('.', $token, 2);
    $expected = b64url(hash_hmac('sha256', $body, cookie_secret(), true));
    if (!hash_equals($expected, $mac)) return null;
    $data = json_decode(b64url_decode($body), true);
    if (!is_array($data) || ($data['exp'] ?? 0) < time()) return null;
    return $data;
}

function is_https(): bool
{
    return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
}

function set_cookie(string $name, string $value, int $expires): void
{
    setcookie($name, $value, [
        'expires' => $expires,
        'path' => '/',
        'secure' => is_https(),
        'httponly' => true,
        'samesite' => 'Lax', // must survive the top-level redirect back from Shopify
    ]);
}

function clear_cookie(string $name): void
{
    set_cookie($name, '', time() - 3600);
}

function current_member(): ?array
{
    return verify($_COOKIE[MEMBER_COOKIE] ?? null);
}

// Only ever redirect back to a path on this site.
function safe_return(?string $path): string
{
    $path = (string) $path;
    if ($path === '' || $path[0] !== '/' || str_starts_with($path, '//') || str_contains($path, '\\')) {
        return '/guide/';
    }
    return $path;
}

function redirect(string $url): never
{
    header('Cache-Control: no-store');
    header('Location: ' . $url, true, 302);
    exit;
}

function locked_page(string $return, string $reason = ''): never
{
    $q = ['return' => $return];
    if ($reason !== '') $q['reason'] = $reason;
    redirect('/guide/locked/?' . http_build_query($q));
}

function http_json(string $method, string $url, array $headers = [], ?string $body = null): array
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => array_merge(['Accept: application/json', 'User-Agent: herman-guide-gate'], $headers),
        CURLOPT_TIMEOUT => 15,
    ]);
    if ($body !== null) curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
    $raw = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    $err = curl_error($ch);
    curl_close($ch);
    if ($raw === false) throw new RuntimeException("request to $url failed: $err");
    $json = json_decode((string) $raw, true);
    if ($status >= 400 || !is_array($json)) {
        throw new RuntimeException("request to $url returned $status: " . substr((string) $raw, 0, 300));
    }
    return $json;
}

// Shopify publishes its OAuth and API endpoints for each store. The config
// can pin them instead (used by the local test harness).
function endpoints(): array
{
    $c = herman_config();
    if (!empty($c['endpoints'])) return $c['endpoints'];
    $shop = $c['shop_domain'];
    $oidc = http_json('GET', "https://$shop/.well-known/openid-configuration");
    $api = http_json('GET', "https://$shop/.well-known/customer-account-api");
    return [
        'authorize' => $oidc['authorization_endpoint'],
        'token' => $oidc['token_endpoint'],
        'logout' => $oidc['end_session_endpoint'] ?? null,
        'graphql' => $api['graphql_api'],
    ];
}

function callback_url(): string
{
    return rtrim(herman_config()['site_url'], '/') . '/members/callback.php';
}

function log_gate(string $msg): void
{
    error_log('[herman-guide] ' . $msg);
}
