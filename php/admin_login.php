<?php
session_start();
require_once 'db_connection.php';

$error = ""; //error message
$debug = ""; //debug message

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = trim($_POST['username']);
    $password = $_POST['password'];
    
    // Prepare the SQL statement
    $stmt = $conn->prepare("SELECT id, password, role FROM users WHERE username = ?");
    if (!$stmt) {
        $error = "Database error: " . $conn->error;
    } else {
        $stmt->bind_param("s", $username);
        $stmt->execute();
        $stmt->bind_result($id, $hashed_password, $role);
        if ($stmt->fetch()) {
            $debug .= "Fetched user: id=$id, role=$role, hashed_password=$hashed_password<br>";
            if ($hashed_password && password_verify($password, $hashed_password)) {
                $debug .= "Password verified.<br>";
                if ($role === 'admin') {
                    $_SESSION['user_id'] = $id;
                    $_SESSION['user_role'] = $role;
                    $_SESSION['admin_logged_in'] = true;
                    header("Location: user_management.php");
                    exit();
                } else {
                    $error = "Access denied. Admins only.";
                }
            } else {
                $debug .= "Password NOT verified.<br>";
                $error = "Invalid username or password.";
            }
        } else {
            $debug .= "No user found for username: $username<br>";
            $error = "Invalid username or password.";
        }
        $stmt->close();
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Login</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        body {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background-color: #ffffff;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .login-container {
            width: 100%;
            max-width: 350px;
            padding: 30px;
            background-color: #ffffff;
            box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.1);
            border-radius: 10px;
            text-align: center;
            position: relative;
        }
        .login-container h1 {
            font-size: 1.8rem;
            font-weight: 600;
            margin-bottom: 25px;
            color: #003673;
        }
        .login-container img {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            margin-bottom: 10px;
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
        .spinner-border {
            display: none;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }
        .error {
            color: red;
            font-size: 0.9rem;
            margin-top: 10px;
        }
    </style>
</head>
<body>
    <div class="login-container">
        <img src="images/logo.jpg" alt="Admin Image">
        <h1>Admin Login</h1>
        <?php if (!empty($error)): ?>
            <div class="error"><?php echo $error; ?></div>
        <?php endif; ?>
        <?php if (!empty($debug)): ?>
            <div class="error">DEBUG: <?php echo $debug; ?></div>
        <?php endif; ?>
        <form id="loginForm" method="POST">
            <div class="mb-3">
                <label for="username" class="form-label">Username</label>
                <div class="input-group">
                    <span class="input-group-text"><i class="fas fa-user"></i></span>
                    <input type="text" class="form-control" id="username" name="username" required minlength="3" maxlength="20">
                </div>
            </div>
            <div class="mb-3">
                <label for="password" class="form-label">Password</label>
                <div class="input-group">
                    <span class="input-group-text"><i class="fas fa-lock"></i></span>
                    <input type="password" class="form-control" id="password" name="password" required minlength="6" maxlength="20">
                    <span class="input-group-text toggle-password" onclick="togglePassword()"><i class="fas fa-eye"></i></span>
                </div>
            </div>
            <button type="submit" class="btn btn-primary w-100">Login</button>
            <p class="mt-3">Don't have an account? <a href="admin_register.php">Register here</a></p>
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading..............</span>
            </div>
        </form>
    </div>
    <script>
        function togglePassword() {
            const passwordInput = document.getElementById('password');
            const passwordToggle = document.querySelector('.toggle-password i');
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                passwordToggle.classList.remove('fa-eye');
                passwordToggle.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                passwordToggle.classList.remove('fa-eye-slash');
                passwordToggle.classList.add('fa-eye');
            }
        }
        document.getElementById('loginForm').addEventListener('submit', function () {
            document.querySelector('.spinner-border').style.display = 'block';
        });
    </script>
</body>
</html>
