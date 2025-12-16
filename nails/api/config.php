// config.php
<?php
// Database Configuration
define('DB_HOST', 'localhost');
define('DB_USER', 'your_username');
define('DB_PASS', 'your_password');
define('DB_NAME', 'crazy_nails');

// Site Configuration
define('SITE_URL', 'https://crazynailsandlashes.com');
define('SITE_NAME', 'Crazy Nails & Lashes');
define('ADMIN_EMAIL', 'admin@crazynailsandlashes.com');

// Upload Configuration
define('UPLOAD_PATH', __DIR__ . '/../uploads/');
define('MAX_FILE_SIZE', 5242880); // 5MB
define('ALLOWED_EXTENSIONS', ['jpg', 'jpeg', 'png', 'gif', 'webp']);

// Timezone
date_default_timezone_set('Asia/Kolkata');

// Error Reporting
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/../logs/error.log');

// Start session
session_start();
?>