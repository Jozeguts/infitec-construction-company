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

// Fetch contact messages for display
$sql = "SELECT * FROM contact_messages ORDER BY submitted_at DESC";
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
    <title>Contact Messages</title>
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
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
</head>
<body>
    <div class="container mt-4">
        <h1 class="mb-4 text-center ">Contact Messages Dashboard</h1>
        <div class="text-end mb-3">
            <a href="logout.php" class="btn btn-danger">Logout</a>
        </div>
        <div class="mb-3 text-center">
        <h2 class="mb-4 text-center">Received Contact Messages</h2>
        </div>
        <div class="table-responsive">
            <table class="table table-bordered table-hover">
                <thead class="table-light">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Inquiry Type</th>
                        <th>Message</th>
                        <th>Submitted At</th>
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
                            echo "<td>" . htmlspecialchars($row['inquiry_type']) . "</td>";
                            echo "<td>" . nl2br(htmlspecialchars($row['message'])) . "</td>";
                            echo "<td>" . htmlspecialchars($row['submitted_at']) . "</td>";
                            echo "<td style='min-width:160px;'>"
                                . "<a href='edit_message.php?id=" . urlencode($row['id']) . "' class='btn btn-sm btn-warning me-1 d-inline-flex align-items-center' style='min-width:70px;font-weight:600;color:#212529;background:#ffc107;border:none;box-shadow:0 2px 6px #ffc10733;'>"
                                . "<i class='fas fa-edit me-1'></i> Edit</a>"
                                . "<form action='delete_message.php' method='POST' style='display:inline;' class='d-inline'>"
                                . "<input type='hidden' name='id' value='" . htmlspecialchars($row['id']) . "'>"
                                . "<button type='submit' class='btn btn-sm btn-danger d-inline-flex align-items-center' style='min-width:70px;font-weight:600;box-shadow:0 2px 6px #dc354533;' onclick=\"return confirm('Are you sure you want to delete this message?');\">"
                                . "<i class='fas fa-trash-alt me-1'></i> Delete</button>"
                                . "</form>"
                                . "</td>";
                            echo "</tr>";
                        }
                    } else {
                        echo "<tr><td colspan='8' class='text-center'>No messages found</td></tr>";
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
