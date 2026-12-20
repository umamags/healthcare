<?php
declare(strict_types=1);

// GET /backend/api/config.php
// Returns only the settings the page needs. The server data path is never sent to the browser.

require_once __DIR__ . '/../lib/common.php';

require_get();
$config = load_config();

send_json(200, [
    'datesToShow' => $config['datesToShow'],
]);
