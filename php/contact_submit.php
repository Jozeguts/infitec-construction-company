<?php
header('Content-Type: application/json');
require_once 'db_connection.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    $inquiry_type = trim($_POST['inquiry_type'] ?? '');
    $message = trim($_POST['message'] ?? '');

    // Validation
    if (!$name || strlen($name) < 2) {
        header('Location: contact.html?error=1');
        exit;
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        header('Location: contact.html?error=2');
        exit;
    }
    if (!$inquiry_type) {
        header('Location: contact.html?error=3');
        exit;
    }
    if (!$message || strlen($message) < 10) {
        header('Location: contact.html?error=4');
        exit;
    }

    $stmt = $conn->prepare("INSERT INTO contact_messages (name, email, phone, inquiry_type, message) VALUES (?, ?, ?, ?, ?)");
    if ($stmt) {
        $stmt->bind_param("sssss", $name, $email, $phone, $inquiry_type, $message);
        if ($stmt->execute()) {
            // Send notification email to admin
            $admin_email = 'infitechpoint@gmail.com';
            $subject = 'New Contact Form Submission';
            $body = "You have received a new contact form submission:\n\n" .
                "Name: $name\n" .
                "Email: $email\n" .
                "Phone: $phone\n" .
                "Inquiry Type: $inquiry_type\n" .
                "Message: $message\n";
            $headers = "From: noreply@" . $_SERVER['SERVER_NAME'] . "\r\n" .
                       "Reply-To: $email\r\n" .
                       "Content-Type: text/plain; charset=UTF-8";
            @mail($admin_email, $subject, $body, $headers);
            header('Location: contact.html?success=1');
            exit;
        } else {
            header('Location: contact.html?error=5');
            exit;
        }
        $stmt->close();
    } else {
        header('Location: contact.html?error=6');
        exit;
    }
}

header('Location: contact.html?error=7');
