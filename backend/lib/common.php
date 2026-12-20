<?php
declare(strict_types=1);

// Shared helpers for the blog API: JSON output, config loading and input checks.

const BACKEND_DIR = __DIR__ . '/..';

function send_json(int $status, array $body): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-cache');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function send_error_json(int $status, string $message): never
{
    send_json($status, ['error' => $message]);
}

function require_get(): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
        header('Allow: GET');
        send_error_json(405, 'Method not allowed');
    }
}

function load_config(): array
{
    $path = BACKEND_DIR . '/config.json';
    $raw = is_file($path) ? file_get_contents($path) : false;
    $config = $raw === false ? null : json_decode($raw, true);
    if (!is_array($config)) {
        send_error_json(500, 'Backend config is missing or invalid');
    }

    $config += [
        'blogDataDir' => '',
        'folders' => ['draft', 'published'],
        'datesToShow' => 10,
    ];
    $config['datesToShow'] = max(1, min(100, (int) $config['datesToShow']));
    return $config;
}

// Expands $HOME and a leading ~ in the configured data folder path.
function data_root(array $config): string
{
    $home = (string) (getenv('HOME') ?: ($_SERVER['HOME'] ?? ''));
    $dir = str_replace('$HOME', $home, (string) $config['blogDataDir']);
    if (str_starts_with($dir, '~/')) {
        $dir = $home . substr($dir, 1);
    }
    $dir = rtrim($dir, '/');

    if ($dir === '' || !is_dir($dir)) {
        send_error_json(503, 'Blog data folder is not available on this server');
    }
    return $dir;
}

// Only names made of safe characters are accepted, so no path can escape the data folder.
function is_valid_date(string $value): bool
{
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $value)) {
        return false;
    }
    [$y, $m, $d] = array_map('intval', explode('-', $value));
    return checkdate($m, $d, $y);
}

function is_valid_slug(string $value): bool
{
    return (bool) preg_match('/^[a-z0-9][a-z0-9-]{0,200}$/', $value);
}
