<?php

// Ensure public/hot is deleted in Vercel to prevent Vite dev server redirection
$hotPath = __DIR__ . '/../public/hot';
if (file_exists($hotPath)) {
    @unlink($hotPath);
}

// Forward Vercel requests to normal Laravel public/index.php
require __DIR__ . '/../public/index.php';

