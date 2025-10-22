<?php
// Check if we're accessing through PHP server
echo "<h1>Website Access Check</h1>";

echo "<h2>Current Access Method</h2>";
echo "Server Software: " . ($_SERVER['SERVER_SOFTWARE'] ?? 'Not available') . "<br>";
echo "Request Method: " . ($_SERVER['REQUEST_METHOD'] ?? 'Not available') . "<br>";
echo "PHP Version: " . phpversion() . "<br>";

echo "<h2>Database Connection Test</h2>";
require_once 'config/database.php';
$pdo = getDBConnection();
if ($pdo) {
    echo "✅ Database connection successful<br>";
} else {
    echo "❌ Database connection failed<br>";
}

echo "<h2>Form Test</h2>";
echo "<p>Try this reservation form:</p>";
echo "<form action='includes/form_functions.php' method='POST' style='border: 1px solid #ccc; padding: 20px; margin: 20px;'>";
echo "<h3>Test Reservation Form</h3>";
echo "<input type='hidden' name='form_type' value='reservation'>";
echo "<label>Name: <input type='text' name='name' value='Test User' required></label><br><br>";
echo "<label>Email: <input type='email' name='email' value='test@example.com' required></label><br><br>";
echo "<label>Phone: <input type='tel' name='phone' value='099231231231' required></label><br><br>";
echo "<label>Date: <input type='date' name='date' value='2025-01-20' required></label><br><br>";
echo "<label>Time: <input type='time' name='time' value='18:00' required></label><br><br>";
echo "<label>Guests: <input type='number' name='guests' value='2' min='1' max='20' required></label><br><br>";
echo "<label>Special Requests: <textarea name='special_requests'>Test reservation from access check</textarea></label><br><br>";
echo "<button type='submit' style='background: #6f42c1; color: white; padding: 10px 20px; border: none; border-radius: 5px;'>Submit Reservation</button>";
echo "</form>";

echo "<h2>Correct Access URLs</h2>";
echo "<p><strong>IMPORTANT:</strong> You must access your website through these URLs:</p>";
echo "<ul>";
echo "<li><strong>Home Page:</strong> <a href='http://localhost/Kapehan ni Kharl/php_pages/index.php'>http://localhost/Kapehan ni Kharl/php_pages/index.php</a></li>";
echo "<li><strong>Contact Page:</strong> <a href='http://localhost/Kapehan ni Kharl/php_pages/contact.php'>http://localhost/Kapehan ni Kharl/php_pages/contact.php</a></li>";
echo "<li><strong>Menu Page:</strong> <a href='http://localhost/Kapehan ni Kharl/php_pages/menu.php'>http://localhost/Kapehan ni Kharl/php_pages/menu.php</a></li>";
echo "<li><strong>Order Page:</strong> <a href='http://localhost/Kapehan ni Kharl/php_pages/buy.php'>http://localhost/Kapehan ni Kharl/php_pages/buy.php</a></li>";
echo "</ul>";

echo "<h2>Common Issues</h2>";
echo "<ol>";
echo "<li><strong>Wrong URL:</strong> Don't open HTML files directly. Use the PHP URLs above.</li>";
echo "<li><strong>XAMPP not running:</strong> Make sure Apache and MySQL are started in XAMPP.</li>";
echo "<li><strong>Wrong port:</strong> Make sure you're using http://localhost (not file://)</li>";
echo "<li><strong>File permissions:</strong> Make sure PHP files are readable by the web server.</li>";
echo "</ol>";

echo "<h2>Quick Test</h2>";
echo "<p>If you can see this page and the form above, your PHP server is working correctly.</p>";
echo "<p>Try submitting the test form above to verify database connectivity.</p>";
?>
