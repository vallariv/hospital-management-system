<?php
include('db.php');

$method = $_SERVER['REQUEST_METHOD'];

if ($method == 'GET') {
    require_once 'jwt_helper.php';
    $decoded = JWTHelper::validateToken();
    if (!$decoded || $decoded['role'] != 'admin') {
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit;
    }
    
    // Fetch all lists
    $doctors = [];
    $result = mysqli_query($con, "select * from doctb");
    while ($row = mysqli_fetch_assoc($result)) $doctors[] = $row;

    $patients = [];
    $result = mysqli_query($con, "select * from patreg");
    while ($row = mysqli_fetch_assoc($result)) $patients[] = $row;

    $appointments = [];
    $result = mysqli_query($con, "select * from appointmenttb");
    while ($row = mysqli_fetch_assoc($result)) $appointments[] = $row;

    $queries = []; // Contact messages
    $result = mysqli_query($con, "select * from contact");
    while ($row = mysqli_fetch_assoc($result)) $queries[] = $row;

    echo json_encode([
        'success' => true,
        'doctors' => $doctors,
        'patients' => $patients,
        'appointments' => $appointments,
        'queries' => $queries
    ]);

} elseif ($method == 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $action = $data['action'] ?? '';

    if ($action == 'add_doctor') {
        $doctor = $data['doctor'];
        $password = $data['password'];
        $email = $data['email'];
        $spec = $data['spec'];
        $docFees = $data['docFees'];

        $query = "insert into doctb(username,password,email,spec,docFees) values('$doctor','$password','$email','$spec','$docFees')";
        if (mysqli_query($con, $query)) {
            echo json_encode(['success' => true, 'message' => 'Doctor added successfully']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Failed to add doctor']);
        }

    } elseif ($action == 'delete_doctor') {
        $email = $data['email'];
        $query = "delete from doctb where email='$email'";
        if (mysqli_query($con, $query)) {
            echo json_encode(['success' => true, 'message' => 'Doctor deleted successfully']);
        } else {
             echo json_encode(['success' => false, 'message' => 'Failed to delete doctor']);
        }
    }
}
?>
