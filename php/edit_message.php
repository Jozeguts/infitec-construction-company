<?php
session_start();
if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header('Location: admin_login.php');
    exit();
}
require_once 'db_connection.php';

// Fetch message for editing
if (isset($_GET['id'])) {
    $id = intval($_GET['id']);
    $stmt = $conn->prepare('SELECT * FROM contact_messages WHERE id = ?');
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $result = $stmt->get_result();
    $message = $result->fetch_assoc();
    $stmt->close();
    if (!$message) {
        die('Message not found.');
    }
} else {
    die('No message ID specified.');
}

// Handle update
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['id'])) {
    $id = intval($_POST['id']);
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    $inquiry_type = trim($_POST['inquiry_type'] ?? '');
    $msg = trim($_POST['message'] ?? '');
    $stmt = $conn->prepare('UPDATE contact_messages SET name=?, email=?, phone=?, inquiry_type=?, message=? WHERE id=?');
    $stmt->bind_param('sssssi', $name, $email, $phone, $inquiry_type, $msg, $id);
    $stmt->execute();
    $stmt->close();
    $_SESSION['edit_success'] = true;
    header('Location: view_contact_messages.php');
    exit();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Message</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
<div class="container mt-5">
    <h2>Edit Contact Message</h2>
    <form method="post">
        <input type="hidden" name="id" value="<?php echo htmlspecialchars($message['id']); ?>">
        <div class="mb-3">
            <label class="form-label">Name</label>
            <input type="text" name="name" class="form-control" value="<?php echo htmlspecialchars($message['name']); ?>" required>
        </div>
        <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" name="email" class="form-control" value="<?php echo htmlspecialchars($message['email']); ?>" required>
        </div>
        <div class="mb-3">
            <label class="form-label">Phone</label>
            <input type="text" name="phone" class="form-control" value="<?php echo htmlspecialchars($message['phone']); ?>">
        </div>
        <div class="mb-3">
            <label class="form-label">Inquiry Type</label>
            <input type="text" name="inquiry_type" class="form-control" value="<?php echo htmlspecialchars($message['inquiry_type']); ?>" required>
        </div>
        <div class="mb-3">
            <label class="form-label">Message</label>
            <textarea name="message" class="form-control" rows="4" required><?php echo htmlspecialchars($message['message']); ?></textarea>
        </div>
        <button type="submit" class="btn btn-primary">Save Changes</button>
        <a href="view_contact_messages.php" class="btn btn-secondary">Cancel</a>
    </form>
</div>
</body>
</html>
