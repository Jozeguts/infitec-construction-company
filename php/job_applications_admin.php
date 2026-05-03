<?php
session_start();
// Simple admin authentication (replace with your own logic)
if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header('Location: admin_login.php');
    exit();
}

require_once 'db_connection.php';

// Enable error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Handle form submission for creating a new job application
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
            $messageAlert = "<div class='alert alert-danger'>Failed to upload CV/Resume.</div>";
        }
    }

    $sql = "INSERT INTO job_applications (name, email, phone, position, cv_filename, message, applied_at) VALUES (?, ?, ?, ?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sssssss", $name, $email, $phone, $position, $cv_filename, $message, $applied_at);

    if ($stmt->execute()) {
        $messageAlert = "<div class='alert alert-success'>Application submitted successfully!</div>";
    } else {
        $messageAlert = "<div class='alert alert-danger'>Error: " . $stmt->error . "</div>";
    }
    $stmt->close();
}

// Handle deletion of an application
if (isset($_GET['delete'])) {
    $id = $_GET['delete'];
    // Optionally, delete the CV file as well
    $cv_sql = "SELECT cv_filename FROM job_applications WHERE id=?";
    $cv_stmt = $conn->prepare($cv_sql);
    $cv_stmt->bind_param("i", $id);
    $cv_stmt->execute();
    $cv_stmt->bind_result($cv_filename);
    if ($cv_stmt->fetch() && $cv_filename && file_exists('uploads/' . $cv_filename)) {
        unlink('uploads/' . $cv_filename);
    }
    $cv_stmt->close();

    $sql = "DELETE FROM job_applications WHERE id=?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        $messageAlert = "<div class='alert alert-success'>Application deleted successfully!</div>";
    } else {
        $messageAlert = "<div class='alert alert-danger'>Error: " . $stmt->error . "</div>";
    }
    $stmt->close();
}

// Fetch data for display
$sql = "SELECT * FROM job_applications ORDER BY applied_at DESC";
$result = $conn->query($sql);
if (!$result) {
    die("Query failed: " . $conn->error);
}

header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Job Applications</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
    body {
         font-family: Arial, sans-serif; 
         background-color: #f4f6f9; 
         color: #343a40; 
        }
    .container { 
        max-width: 1200px; 
        margin: auto; 
        padding: 20px; 
        background-color: #fff; 
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); 
        border-radius: 8px; 
    }
    h1 { 
        font-size: 2.5rem; 
        font-weight: 700; 
        color: #003673; 
    }
    .btn-primary { 
        background-color: #007bff; 
        border-color: #007bff; 
        transition: background-color 0.3s ease; 
    }
    .btn-primary:hover { 
        background-color: #0056b3; 
        border-color: #004085; 
    }
    .table-responsive { 
        max-height: 400px; 
        overflow-y: auto; 
    }
    .table { 
        margin-bottom: 0; 
        width: 100%; 
        max-width: 100%; 
        background-color: #fff; 
        border: 1px solid #dee2e6; 
        border-collapse: collapse; 
    }
    .table thead th { 
        background-color: #003673; 
        color:white; 
        border-bottom: 2px solid #dee2e6; 
        text-align: center; 
        padding: 8px 10px; 
        border: 1px solid #dee2e6; 
    }
    .table tbody td { 
        vertical-align: middle; 
        text-align: center; 
        border-top: 1px solid #dee2e6; 
        padding: 6px 10px; 
        border: 1px solid #dee2e6; 
    }
    .table tbody tr { 
        background-color: #ffffff; 
    }
    .table tbody tr:hover { 
        background-color: #f1f1f1; 
    }
    .table tbody td a { 
        margin-right: 5px; 
    }
    .table tbody td:last-child { 
        text-align: center; 
    }
    .btn-sm { 
        padding: 5px 10px; 
        font-size: 0.875rem; 
    }
    .alert { 
        margin-bottom: 20px; 
    }
    @media (max-width: 768px) {
         h1 {
             font-size: 1.75rem; 
        }
        .container { 
            padding: 10px; 
        } 
        .btn-sm { 
            padding: 3px 7px; 
            font-size: 0.75rem; 
        } 
    }
    </style>
</head>
<body>
    <div class="container mt-4">
        <h1 class="mb-4 text-center ">Job Applications Dashboard</h1>
        <div class="text-end mb-3">
            <a href="logout.php" class="btn btn-danger">Logout</a>
        </div>
        <!-- Display messages -->
        <?php if (isset($messageAlert)) echo $messageAlert; ?>
        <div class="mb-3 text-center">
        <h2 class="mb-4 text-center">Received Job Applications</h2>
        </div>
        <div class="table-responsive">
            <table class="table table-bordered table-hover">
                <thead class="table-light">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Position</th>
                        <th>CV/Resume</th>
                        <th>Message</th>
                        <th>Applied At</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <?php
                    if ($result->num_rows > 0) {
                        while ($row = $result->fetch_assoc()) {
                            echo "<tr>";
                            echo "<td>" . htmlspecialchars($row['id']) . "</td>";
                            echo "<td>" . htmlspecialchars($row['name']) . "</td>";
                            echo "<td>" . htmlspecialchars($row['email']) . "</td>";
                            echo "<td>" . htmlspecialchars($row['phone']) . "</td>";
                            echo "<td>" . htmlspecialchars($row['position']) . "</td>";
                            if ($row['cv_filename']) {
                                echo "<td><a href='uploads/" . htmlspecialchars($row['cv_filename']) . "' target='_blank'>Download</a></td>";
                            } else {
                                echo "<td>-</td>";
                            }
                            echo "<td>" . nl2br(htmlspecialchars($row['message'])) . "</td>";
                            echo "<td>" . htmlspecialchars($row['applied_at']) . "</td>";
                            echo "<td>
                                <a href='?delete=" . $row['id'] . "' class='btn btn-danger btn-sm ms-2' onclick=\"return confirm('Are you sure?')\">Delete</a>
                            </td>";
                            echo "</tr>";
                        }
                    } else {
                        echo "<tr><td colspan='9' class='text-center'>No applications found</td></tr>";
                    }
                    ?>
                </tbody>
            </table>
        </div>
    </div>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
<?php
$conn->close();
?>
