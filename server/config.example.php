<?php
return [
    // Replace during packaging/setup. Keep this configuration outside public_html.
    'secret' => 'REPLACE_WITH_64_RANDOM_HEX_CHARACTERS',
    'admin_key' => 'REPLACE_WITH_A_DIFFERENT_64_RANDOM_HEX_STRING',
    'google_key' => '', // Optional PageSpeed Insights key. No key means that check is skipped.
    'storage' => __DIR__ . '/data',
    'max_active' => 3,
    'max_per_ip_hour' => 30,
];
