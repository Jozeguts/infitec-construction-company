<?php
session_start();
require_once 'db_connection.php';

// Only allow logged-in users to reset their own password
if (!isset($_SESSION['user_id'])) {
    header('Location: admin_login.php');
    exit();
}

$error = "";
$success = false;

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $user_id = $_SESSION['user_id'];
    $old_password = $_POST['old_password'];
    $new_password = $_POST['new_password'];
    $confirm_password = $_POST['confirm_password'];

    // Fetch current password hash
    $stmt = $conn->prepare("SELECT password FROM users WHERE id = ?");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $stmt->bind_result($current_hash);
    $stmt->fetch();
    $stmt->close();

    if (!password_verify($old_password, $current_hash)) {
        $error = "Old password is incorrect.";
    } elseif ($new_password !== $confirm_password) {
        $error = "Passwords do not match.";
    } elseif (strlen($new_password) < 6) {
        $error = "Password must be at least 6 characters.";
    } else {
        $hashed_password = password_hash($new_password, PASSWORD_DEFAULT);
        $stmt = $conn->prepare("UPDATE users SET password = ? WHERE id = ?");
        $stmt->bind_param("si", $hashed_password, $user_id);
        if ($stmt->execute()) {
            $success = true;
        } else {
            $error = "Password reset failed. Please try again.";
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
    <title>Reset Password</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css">
    <style>
        body {
             display: flex; 
             justify-content: center; 
             align-items: center; 
             height: 100vh; 
             background-color: #003673; 
             font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            }
        .reset-container { 
            width: 100%; 
            max-width: 350px; 
            padding: 30px; 
            background-color: #fff; 
            box-shadow: 0px 0px 20px rgba(0,0,0,0.1); 
            border-radius: 10px; 
            text-align: center; 
            position: relative; 
        }
        .reset-container h1 { 
            font-size: 1.5rem; 
            font-weight: 600; 
            margin-bottom: 25px; 
            color: #003673; 
        }
        .form-label { 
            font-size: 0.95rem; 
            font-weight: 600; 
            color: black; 
        }
        .form-control { 
            height: 40px; 
            padding: 10px; 
            border-radius: 5px; 
            font-size: 0.95rem; 
            border: 1px solid #ced4da; 
            transition: border-color 0.3s ease; 
        }
        .btn-primary { 
            background-color: #003673; 
            border-color: #003673; 
            font-size: 1rem; 
            font-weight: 500; 
            border-radius: 5px; 
            padding: 10px; 
            margin-top: 20px; 
            transition: background-color 0.3s ease; 
        }
        .btn-primary:hover { 
            background-color: green; 
        }
        .error { 
            color: red; 
            font-size: 0.9rem; 
            margin-top: 10px; 
        }
        .success {
             color: green; 
             font-size: 0.95rem; 
             margin-top: 10px;
             }
    </style>
</head>
<body>
    <div class="reset-container">
        <h1>Reset Password</h1>
        <?php if ($success): ?>
            <div class="success">Password reset successful!</div>
        <?php else: ?>
            <?php if (!empty($error)): ?>
                <div class="error"><?php echo $error; ?></div>
            <?php endif; ?>
            <form method="POST">
                <div class="mb-3">
                    <label for="old_password" class="form-label">Old Password</label>
                    <input type="password" class="form-control" id="old_password" name="old_password" required minlength="6" maxlength="20">
                </div>
                <div class="mb-3">
                    <label for="new_password" class="form-label">New Password</label>
                    <input type="password" class="form-control" id="new_password" name="new_password" required minlength="6" maxlength="20">
                </div>
                <div class="mb-3">
                    <label for="confirm_password" class="form-label">Confirm New Password</label>
                    <input type="password" class="form-control" id="confirm_password" name="confirm_password" required minlength="6" maxlength="20">
                </div>
                <button type="submit" class="btn btn-primary w-100">Reset Password</button>
                <p class="mt-3"><a href="user_management.php">Back to Dashboard</a></p>
            </form>
        <?php endif; ?>
    </div>
</body>
</html>
