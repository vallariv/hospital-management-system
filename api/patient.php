<?php
include('db.php');

$method = $_SERVER['REQUEST_METHOD'];

if ($method == 'GET') {
    // Fetch dashboard data
    $pid = $_GET['pid'] ?? '';
    
    if (empty($pid)) {
        echo json_encode(['success' => false, 'message' => 'Missing PID']);
        exit;
    }

    $appointments = [];
    $prescriptions = [];

    require_once 'jwt_helper.php';
    $decoded = JWTHelper::validateToken();
    if (!$decoded || $decoded['role'] != 'patient') {
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit;
    }
    $pid = $decoded['pid']; // Use PID from token!
    $query = "select ID,doctor,docFees,appdate,apptime,userStatus,doctorStatus from appointmenttb where pid='$pid'";
    $result = mysqli_query($con, $query);
    while ($row = mysqli_fetch_assoc($result)) {
        $appointments[] = $row;
    }

    // Fetch Prescriptions
    $query2 = "select doctor,ID,appdate,apptime,disease,allergy,prescription from prestb where pid='$pid'";
    $result2 = mysqli_query($con, $query2);
    while ($row2 = mysqli_fetch_assoc($result2)) {
        $prescriptions[] = $row2;
    }

    echo json_encode([
        'success' => true,
        'appointments' => $appointments,
        'prescriptions' => $prescriptions
    ]);

} elseif ($method == 'POST') {
    // Handle booking and cancellation
    $data = json_decode(file_get_contents("php://input"), true);
    $action = $data['action'] ?? '';

    if ($action == 'book_appointment') {
        $pid = $data['pid'];
        $fname = $data['fname'];
        $lname = $data['lname'];
        $gender = $data['gender'];
        $email = $data['email'];
        $contact = $data['contact'];
        $doctor = $data['doctor'];
        $docFees = $data['docFees'];
        $appdate = $data['appdate'];
        $apptime = $data['apptime'];

        $query = "insert into appointmenttb(pid,fname,lname,gender,email,contact,doctor,docFees,appdate,apptime,userStatus,doctorStatus) values('$pid','$fname','$lname','$gender','$email','$contact','$doctor','$docFees','$appdate','$apptime','1','1')";
        if (mysqli_query($con, $query)) {
            echo json_encode(['success' => true, 'message' => 'Appointment booked successfully']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Failed to book appointment']);
        }

    } elseif ($action == 'cancel_appointment') {
        $ID = $data['ID'];
        $query = "update appointmenttb set userStatus='0' where ID='$ID'";
        if (mysqli_query($con, $query)) {
            echo json_encode(['success' => true, 'message' => 'Appointment cancelled successfully']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Failed to cancel appointment']);
        }
    }
}
?>
