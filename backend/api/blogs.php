<?php
declare(strict_types=1);

// GET /backend/api/blogs.php
// Returns the newest dates that have posts, each with its post summaries.

require_once __DIR__ . '/../lib/blogs.php';

require_get();
$config = load_config();
$root = data_root($config);
$folders = array_values(array_filter($config['folders'], 'is_string'));

$dates = [];
foreach (list_dates_newest_first($root, $folders) as $date) {
    $summaries = list_summaries_for_date($root, $folders, $date);
    if ($summaries === []) {
        continue; // a date folder with no posts does not count towards the limit
    }
    $dates[] = ['date' => $date, 'posts' => $summaries];
    if (count($dates) === $config['datesToShow']) {
        break;
    }
}

send_json(200, ['dates' => $dates]);
