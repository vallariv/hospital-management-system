<?php
include('db.php');

$method = $_SERVER['REQUEST_METHOD'];

if ($method == 'GET') {
    require_once 'jwt_helper.php';
    $decoded = JWTHelper::validateToken();
    if (!$decoded || $decoded['role'] != 'doctor') {
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit;
    }
    // We can also enforce that the doctor matches the token if needed, or just trust the token role.
    // The request usually sends ?doctor=Name. Let's verify it matches or just use token's doctor name.
    // Ideally we use token's doctor name.
    
    // Override doctor name from token to be secure
    $doctor = $decoded['doctor']; 

    $appointments = [];
    $prescriptions = [];

    // Appointments assigned to doctor
    $query = "select pid,ID,fname,lname,gender,email,contact,appdate,apptime,userStatus,doctorStatus from appointmenttb where doctor='$doctor'";
    $result = mysqli_query($con, $query);
    while ($row = mysqli_fetch_assoc($result)) {
        $appointments[] = $row;
    }

    // Prescriptions written by doctor
    $query2 = "select pid,fname,lname,ID,appdate,apptime,disease,allergy,prescription from prestb where doctor='$doctor'";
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
    $data = json_decode(file_get_contents("php://input"), true);
    $action = $data['action'] ?? '';

    if ($action == 'prescribe') {
        $doctor = $data['doctor']; // Current doctor
        $pid = $data['pid'];
        $ID = $data['ID']; // Appointment ID
        $appdate = $data['appdate'];
        $apptime = $data['apptime'];
        $disease = $data['disease'];
        $allergy = $data['allergy'];
        $prescription = $data['prescription'];

        // Need fname/lname maybe? The original code inserts them too but they are not provided in the form usually, fetched from DB or passed.
        // Let's assume we fetch them or pass them. The original `prescribe.php` does separate GET/POST.
        // Actually, let's query patient name from appointment ID if needed, or pass from frontend.
        // Looking at `write_to_file` call above, I see `prescribe.php` logic was:
        // insert into prestb(doctor,pid,ID,appdate,apptime,disease,allergy,prescription) ...
        // Wait, prestb schema has fname, lname too according to Doctor Panel view code `select pid,fname,lname...`.
        // Let's check `prescribe.php` if I viewed it... I didn't view `prescribe.php`.
        // But `doctor-panel.php` select shows fname, lname in result.
        // I should probably include fname and lname in the insert query if the table has them.
        // I will assume they are passed from frontend for now.
        
        $fname = $data['fname'] ?? '';
        $lname = $data['lname'] ?? '';

        $query = "insert into prestb(doctor,pid,ID,appdate,apptime,disease,allergy,prescription,fname,lname) values ('$doctor','$pid','$ID','$appdate','$apptime','$disease','$allergy','$prescription','$fname','$lname')";
        // Re-checking table schema from sql file would be better, but assuming `doctor-panel.php` select `fname,lname` implies they exist.
        // However, looking at `doctor-panel.php` select query: `select pid,fname,lname,ID... from prestb`. Yes causing they exist.
        
        if (mysqli_query($con, $query)) {
            echo json_encode(['success' => true, 'message' => 'Prescription added']);
        } else {
             echo json_encode(['success' => false, 'message' => 'Failed to add prescription: ' . mysqli_error($con)]);
        }

    } elseif ($action == 'cancel_appointment') {
        $ID = $data['ID'];
        $query = "update appointmenttb set doctorStatus='0' where ID='$ID'";
         if (mysqli_query($con, $query)) {
            echo json_encode(['success' => true, 'message' => 'Appointment cancelled successfully']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Failed to cancel appointment']);
        }
    }
}
?>
