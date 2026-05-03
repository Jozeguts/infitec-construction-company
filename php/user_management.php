<?php
session_start();
require_once 'db_connection.php';

// Only allow admins
if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header('Location: admin_login.php');
    exit();
}

// Handle user deletion
if (isset($_GET['delete'])) {
    $delete_id = intval($_GET['delete']);
    if ($delete_id !== $_SESSION['user_id']) { // Prevent self-delete
        $stmt = $conn->prepare("DELETE FROM users WHERE id = ?");
        $stmt->bind_param("i", $delete_id);
        $stmt->execute();
        $stmt->close();
        $message = "<div class='alert alert-success'>User deleted.</div>";
    } else {
        $message = "<div class='alert alert-danger'>You cannot delete your own account while logged in.</div>";
    }
}

// Handle user update (edit)
if (isset($_POST['edit_user'])) {
    $edit_id = intval($_POST['edit_id']);
    $edit_username = trim($_POST['edit_username']);
    $edit_role = $_POST['edit_role'];
    if ($edit_id && $edit_username && $edit_role) {
        $stmt = $conn->prepare("UPDATE users SET username=?, role=? WHERE id=?");
        $stmt->bind_param("ssi", $edit_username, $edit_role, $edit_id);
        if ($stmt->execute()) {
            $message = "<div class='alert alert-success'>User updated.</div>";
        } else {
            $message = "<div class='alert alert-danger'>Update failed.</div>";
        }
        $stmt->close();
    }
}

// Handle search and filtering
$search = isset($_GET['search']) ? trim($_GET['search']) : '';
$role_filter = isset($_GET['role']) ? $_GET['role'] : '';

$where = [];
$params = [];
$types = '';
if ($search !== '') {
    $where[] = "username LIKE ?";
    $params[] = "%$search%";
    $types .= 's';
}
if ($role_filter !== '' && in_array($role_filter, ['admin', 'user'])) {
    $where[] = "role = ?";
    $params[] = $role_filter;
    $types .= 's';
}
$where_sql = $where ? ('WHERE ' . implode(' AND ', $where)) : '';

$sql = "SELECT id, username, role FROM users $where_sql ORDER BY id ASC";
$stmt = $conn->prepare($sql);
if ($params) {
    $stmt->bind_param($types, ...$params);
}
$stmt->execute();
$result = $stmt->get_result();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin & User Management</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css">
    <style>
        body {
             background: #f4f6f9; 
             font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            }

        .container { 
            max-width: 800px; 
            margin: 40px auto; 
            background: #fff; 
            border-radius: 10px; 
            box-shadow: 0 4px 16px rgba(0,0,0,0.08); 
            padding: 30px; 
        }
        h1 { 
            color: #003673; 
            font-weight: 700; 
        }
        .table th, .table td {
             vertical-align: middle; 
            }
    </style>
</head>
<body>
    <div class="container">
        <div class="text-end mb-3">
            <a href="logout.php" class="btn btn-danger">Logout</a>
        </div>
        <h1 class="mb-4 text-center">Admin & User Management</h1>
        
        <?php if (isset($message)) echo $message; ?>
        
        <!-- Search and Filter Form -->
        <form class="row g-2 mb-3" method="get" action="">
            <div class="col-md-4">
                <input type="text" name="search" class="form-control" placeholder="Search by username" value="<?php echo htmlspecialchars($search); ?>">
            </div>
            <div class="col-md-3">
                <select name="role" class="form-select">
                    <option value="">All Roles</option>
                    <option value="admin" <?php if ($role_filter==='admin') echo 'selected'; ?>>Admin</option>
                    <option value="user" <?php if ($role_filter==='user') echo 'selected'; ?>>User</option>
                </select>
            </div>
            <div class="col-md-2">
                <button type="submit" class="btn btn-info w-100">Filter</button>
            </div>
            <div class="col-md-2">
                <a href="user_management.php" class="btn btn-secondary w-100">Reset</a>
            </div>
        </form>

        <table class="table table-bordered table-hover">
            <thead class="table-light">
                <tr>
                    <th>ID</th>
                    <th>Username</th>
                    <th>Role</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <?php while ($row = $result->fetch_assoc()): ?>
                    <tr>
                        <td><?php echo htmlspecialchars($row['id']); ?></td>
                        <td><?php echo htmlspecialchars($row['username']); ?></td>
                        <td><?php echo htmlspecialchars($row['role']); ?></td>
                        <td>
                            <?php if ($row['id'] != $_SESSION['user_id']): ?>
                                <a href="?delete=<?php echo $row['id']; ?>" class="btn btn-danger btn-sm" onclick="return confirm('Delete this user?')">Delete</a>
                                <button class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#editUserModal<?php echo $row['id']; ?>">Edit</button>
                            <?php else: ?>
                                <span class="text-muted">(You)</span>
                                <button class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#editUserModal<?php echo $row['id']; ?>">Edit</button>
                            <?php endif; ?>
                        </td>
                    </tr>

                    <!-- Edit User Modal -->
                    <div class="modal fade" id="editUserModal<?php echo $row['id']; ?>" tabindex="-1" aria-labelledby="editUserModalLabel<?php echo $row['id']; ?>" aria-hidden="true">
                        <div class="modal-dialog">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title" id="editUserModalLabel<?php echo $row['id']; ?>">Edit User</h5>
                                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div class="modal-body">
                                    <form method="POST" action="">
                                        <input type="hidden" name="edit_id" value="<?php echo $row['id']; ?>">
                                        <div class="mb-3">
                                            <label for="edit_username" class="form-label">Username</label>
                                            <input type="text" class="form-control" id="edit_username" name="edit_username" value="<?php echo htmlspecialchars($row['username']); ?>" required>
                                        </div>
                                        <div class="mb-3">
                                            <label for="edit_role" class="form-label">Role</label>
                                            <select class="form-select" id="edit_role" name="edit_role" required>
                                                <option value="admin" <?php echo $row['role'] === 'admin' ? 'selected' : ''; ?>>Admin</option>
                                                <option value="user" <?php echo $row['role'] === 'user' ? 'selected' : ''; ?>>User</option>
                                            </select>
                                        </div>
                                        <button type="submit" name="edit_user" class="btn btn-primary">Save changes</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                <?php endwhile; ?>
            </tbody>
        </table>
        <a href="reset_password.php" class="btn btn-warning">Change My Password</a>
        <a href="admin_register.php" class="btn btn-primary ms-2">Add New Admin</a>
        <a href="view_contact_messages.php" class="btn btn-success ms-2">Contact Messages</a>
        <a href="job_applications_admin.php" class="btn btn-secondary ms-2">Applications</a>
        
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
<?php $conn->close(); ?>
