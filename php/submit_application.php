<?php
require_once 'db_connection.php';

// Enable error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $name = $_POST['name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    $position = $_POST['position'];
    $message = $_POST['message'];
    $applied_at = date('Y-m-d H:i:s');
    $cv_filename = null;

    // Handle file upload
    if (isset($_FILES['cv']) && $_FILES['cv']['error'] == UPLOAD_ERR_OK) {
        $uploadDir = 'uploads/';
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }
        $cv_filename = uniqid('cv_') . '_' . basename($_FILES['cv']['name']);
        $uploadFile = $uploadDir . $cv_filename;
        if (!move_uploaded_file($_FILES['cv']['tmp_name'], $uploadFile)) {
            $error = 'Failed to upload CV/Resume.';
        }
    }

    if (!isset($error)) {
        $sql = "INSERT INTO job_applications (name, email, phone, position, cv_filename, message, applied_at) VALUES (?, ?, ?, ?, ?, ?, ?)";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("sssssss", $name, $email, $phone, $position, $cv_filename, $message, $applied_at);
        if ($stmt->execute()) {
            $success = true;
        } else {
            $error = 'Error: ' . $stmt->error;
        }
        $stmt->close();
    }
}
$conn->close();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Application Submitted</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
    <div class="container py-5">
        <div class="row justify-content-center">
            <div class="col-md-8">
                <div class="card shadow-sm p-4">
                    <?php if (isset($success) && $success): ?>
                        <h2 class="text-success mb-3">Thank you for your application!</h2>
                        <p>We have received your application and will contact you if your profile matches our needs.</p>
                        <a href="careers.html" class="btn btn-primary mt-3">Back to Careers</a>
                    <?php else: ?>
                        <h2 class="text-danger mb-3">Submission Failed</h2>
                        <p><?php echo isset($error) ? htmlspecialchars($error) : 'An unknown error occurred.'; ?></p>
                        <a href="careers.html" class="btn btn-secondary mt-3">Back to Application Form</a>
                    <?php endif; ?>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
