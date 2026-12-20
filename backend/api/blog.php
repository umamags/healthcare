<?php
declare(strict_types=1);

// GET /backend/api/blog.php?date=YYYY-MM-DD&slug=some-slug
// Returns one post with its full body. Editorial review notes are not included.

require_once __DIR__ . '/../lib/blogs.php';

require_get();

$date = (string) ($_GET['date'] ?? '');
$slug = (string) ($_GET['slug'] ?? '');
if (!is_valid_date($date) || !is_valid_slug($slug)) {
    send_error_json(400, 'Invalid date or slug');
}

$config = load_config();
$root = data_root($config);
$folders = array_values(array_filter($config['folders'], 'is_string'));

$post = find_post($root, $folders, $date, $slug);
if ($post === null) {
    send_error_json(404, 'Post not found');
}

send_json(200, ['post' => $post]);
