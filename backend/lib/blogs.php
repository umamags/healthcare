<?php
declare(strict_types=1);

// Reads the blog markdown files: front matter parsing, scanning date folders and building responses.

require_once __DIR__ . '/common.php';

// Front matter values are JSON-compatible (quoted strings, arrays, null), so json_decode handles them.
// Anything that is not valid JSON is kept as a plain string.
function parse_front_matter(string $text): array
{
    if (!preg_match('/\A---\R(.*?)\R---\R?(.*)\z/s', $text, $m)) {
        return [[], $text];
    }

    $meta = [];
    foreach (preg_split('/\R/', $m[1]) ?: [] as $line) {
        if (!preg_match('/^([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/', $line, $kv)) {
            continue;
        }
        $value = trim($kv[2]);
        $decoded = json_decode($value, true);
        $meta[$kv[1]] = json_last_error() === JSON_ERROR_NONE ? $decoded : trim($value, "\"'");
    }

    return [$meta, ltrim($m[2], "\r\n")];
}

function read_post(string $file, string $folder, string $date, string $slug): ?array
{
    $text = @file_get_contents($file);
    if ($text === false) {
        return null;
    }
    [$meta, $body] = parse_front_matter($text);

    return [
        'date' => $date,
        'slug' => $slug,
        'status' => $folder,
        'title' => (string) ($meta['title'] ?? $slug),
        'dek' => (string) ($meta['dek'] ?? ''),
        'category' => (string) ($meta['category'] ?? ''),
        'publicationDate' => $meta['publication_date'] ?? null,
        'evidenceLevel' => $meta['evidence_level'] ?? null,
        'tags' => is_array($meta['tags'] ?? null) ? array_values($meta['tags']) : [],
        'sourceUrls' => is_array($meta['source_urls'] ?? null) ? array_values($meta['source_urls']) : [],
        'body' => $body,
    ];
}

// Each date folder name is a day, so the list of days is the union of date folders across all status folders.
function list_dates_newest_first(string $root, array $folders): array
{
    $dates = [];
    foreach ($folders as $folder) {
        $base = $root . '/' . $folder;
        if (!is_dir($base)) {
            continue;
        }
        foreach (scandir($base) ?: [] as $entry) {
            if (is_valid_date($entry) && is_dir($base . '/' . $entry)) {
                $dates[$entry] = true;
            }
        }
    }
    $list = array_keys($dates);
    rsort($list, SORT_STRING);
    return $list;
}

// Returns the summaries for one date, across all status folders, sorted by title.
function list_summaries_for_date(string $root, array $folders, string $date): array
{
    $summaries = [];
    foreach ($folders as $folder) {
        $dir = $root . '/' . $folder . '/' . $date;
        if (!is_dir($dir)) {
            continue;
        }
        foreach (glob($dir . '/*.md') ?: [] as $file) {
            $slug = basename($file, '.md');
            if (!is_valid_slug($slug)) {
                continue;
            }
            $post = read_post($file, $folder, $date, $slug);
            if ($post === null) {
                continue;
            }
            unset($post['body']); // summaries stay small; the body is served by blog.php
            $summaries[] = $post;
        }
    }
    usort($summaries, fn($a, $b) => strcasecmp($a['title'], $b['title']));
    return $summaries;
}

// Finds one post by date and slug. Returns null when no status folder holds it.
function find_post(string $root, array $folders, string $date, string $slug): ?array
{
    foreach ($folders as $folder) {
        $file = $root . '/' . $folder . '/' . $date . '/' . $slug . '.md';
        if (is_file($file)) {
            return read_post($file, $folder, $date, $slug);
        }
    }
    return null;
}
