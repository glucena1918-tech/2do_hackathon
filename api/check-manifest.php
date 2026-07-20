<?php
header('Content-Type: application/json');

$manifestPath = __DIR__ . '/../public/build/manifest.json';
$exists = file_exists($manifestPath);

echo json_encode([
    'exists' => $exists,
    'path' => $manifestPath,
    'content' => $exists ? json_decode(file_get_contents($manifestPath), true) : null
], JSON_PRETTY_PRINT);
