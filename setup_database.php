<?php
// Database Setup Script
error_reporting(E_ALL);
ini_set('display_errors', 1);

echo "<h1>Database Setup for Kapehan ni Kharl</h1>";

// Include database configuration
require_once 'config/database.php';

echo "<h2>Step 1: Testing Database Connection</h2>";
$pdo = getDBConnection();

if (!$pdo) {
    echo "<p style='color: red;'>❌ Database connection failed!</p>";
    echo "<p>Please check:</p>";
    echo "<ul>";
    echo "<li>XAMPP is running (Apache and MySQL)</li>";
    echo "<li>Database 'kapehan_ni_kharl' exists</li>";
    echo "<li>Username and password are correct</li>";
    echo "</ul>";
    exit;
}

echo "<p style='color: green;'>✅ Database connection successful!</p>";

echo "<h2>Step 2: Creating Database Tables</h2>";

try {
    // Initialize database tables
    $result = initializeDatabase();
    
    if ($result) {
        echo "<p style='color: green;'>✅ Database tables created successfully!</p>";
    } else {
        echo "<p style='color: red;'>❌ Failed to create database tables!</p>";
    }
} catch (Exception $e) {
    echo "<p style='color: red;'>❌ Error creating tables: " . $e->getMessage() . "</p>";
}

echo "<h2>Step 3: Verifying Tables</h2>";

try {
    $tables = ['reservations', 'contact_messages', 'feedback', 'catering_requests', 'orders', 'newsletter_subscribers'];
    
    foreach ($tables as $table) {
        $stmt = $pdo->query("SHOW TABLES LIKE '$table'");
        if ($stmt->rowCount() > 0) {
            echo "<p style='color: green;'>✅ Table '$table' exists</p>";
            
            // Check table structure
            $stmt = $pdo->query("DESCRIBE $table");
            $columns = $stmt->fetchAll();
            echo "<ul>";
            foreach ($columns as $column) {
                echo "<li>{$column['Field']} - {$column['Type']}</li>";
            }
            echo "</ul>";
        } else {
            echo "<p style='color: red;'>❌ Table '$table' does not exist</p>";
        }
    }
} catch (Exception $e) {
    echo "<p style='color: red;'>❌ Error checking tables: " . $e->getMessage() . "</p>";
}

echo "<h2>Step 4: Testing Table Insertion</h2>";

try {
    // Test inserting into reservations table
    $stmt = $pdo->prepare("INSERT INTO reservations (name, email, phone, date, time, guests, special_requests) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $result = $stmt->execute([
        'Test User',
        'test@example.com',
        '099231231231',
        '2025-01-30',
        '18:00',
        2,
        'Test reservation'
    ]);
    
    if ($result) {
        echo "<p style='color: green;'>✅ Test reservation inserted successfully!</p>";
        echo "<p>New reservation ID: " . $pdo->lastInsertId() . "</p>";
        
        // Clean up test data
        $stmt = $pdo->prepare("DELETE FROM reservations WHERE email = ?");
        $stmt->execute(['test@example.com']);
        echo "<p>Test data cleaned up.</p>";
    } else {
        echo "<p style='color: red;'>❌ Test reservation insertion failed!</p>";
    }
} catch (Exception $e) {
    echo "<p style='color: red;'>❌ Error testing insertion: " . $e->getMessage() . "</p>";
}

echo "<h2>Step 5: Current Database Status</h2>";

try {
    foreach ($tables as $table) {
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM $table");
        $result = $stmt->fetch();
        echo "<p>Table '$table': {$result['count']} records</p>";
    }
} catch (Exception $e) {
    echo "<p style='color: red;'>❌ Error checking record counts: " . $e->getMessage() . "</p>";
}

echo "<h2>Step 6: Next Steps</h2>";
echo "<p>If all tables are created successfully, your forms should now work!</p>";
echo "<p>Test your reservation form at: <a href='php_pages/index.php'>Home Page</a></p>";
echo "<p>Check phpMyAdmin to see your data: <a href='http://localhost/phpmyadmin'>phpMyAdmin</a></p>";

echo "<h2>Database Configuration Summary</h2>";
echo "<ul>";
echo "<li><strong>Host:</strong> " . DB_HOST . "</li>";
echo "<li><strong>Database:</strong> " . DB_NAME . "</li>";
echo "<li><strong>User:</strong> " . DB_USER . "</li>";
echo "<li><strong>Password:</strong> " . (DB_PASS ? 'Set' : 'Not set') . "</li>";
echo "</ul>";
?>
