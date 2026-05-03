<?php
session_start();
require_once 'db_connection.php';

$error = "";
$success = false;

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = trim($_POST['username']);
    $password = $_POST['password'];
    $confirm_password = $_POST['confirm_password'];
    $role = 'admin'; // Only allow admin registration for now

    if (strlen($username) < 3 || strlen($username) > 20) {
        $error = "Username must be between 3 and 20 characters.";
    } elseif ($password !== $confirm_password) {
        $error = "Passwords do not match.";
    } elseif (strlen($password) < 6) {
        $error = "Password must be at least 6 characters.";
    } else {
        // Check if username exists
        $stmt = $conn->prepare("SELECT id FROM users WHERE username = ?");
        $stmt->bind_param("s", $username);
        $stmt->execute();
        $stmt->store_result();
        if ($stmt->num_rows > 0) {
            $error = "Username already exists.";
        } else {
            $hashed_password = password_hash($password, PASSWORD_DEFAULT);
            $stmt = $conn->prepare("INSERT INTO users (username, password, role) VALUES (?, ?, ?)");
            $stmt->bind_param("sss", $username, $hashed_password, $role);
            if ($stmt->execute()) {
                $success = true;
            } else {
                $error = "Registration failed. Please try again.";
            }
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
    <title>Admin Registration</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        body { 
            display: flex; 
            justify-content: center; 
            align-items: center; 
            height: 100vh; 
            background-color: #003673; 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
        }
        .register-container { 
            width: 100%; 
            max-width: 350px; 
            padding: 30px; 
            background-color: #fff; 
            box-shadow: 0px 0px 20px rgba(0,0,0,0.1); 
            border-radius: 10px; 
            text-align: center; 
            position: relative; 
        }
        .register-container h1 {
            font-size: 1.8rem; 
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
    <div class="register-container">
        <h1>Admin Registration</h1>
        <?php if ($success): ?>
            <div class="success">Registration successful! <a href="admin_login.php">Login here</a>.</div>
        <?php else: ?>
            <?php if (!empty($error)): ?>
                <div class="error"><?php echo $error; ?></div>
            <?php endif; ?>
            <form method="POST">
                <div class="mb-3">
                    <label for="username" class="form-label">Username</label>
                    <input type="text" class="form-control" id="username" name="username" required minlength="3" maxlength="20">
                </div>
                <div class="mb-3">
                    <label for="password" class="form-label">Password</label>
                    <input type="password" class="form-control" id="password" name="password" required minlength="6" maxlength="20">
                </div>
                <div class="mb-3">
                    <label for="confirm_password" class="form-label">Confirm Password</label>
                    <input type="password" class="form-control" id="confirm_password" name="confirm_password" required minlength="6" maxlength="20">
                </div>
                <button type="submit" class="btn btn-primary w-100">Register</button>
                <p class="mt-3">Already have an account? <a href="admin_login.php">Login here</a></p>
            </form>
        <?php endif; ?>
    </div>
</body>
</html>
