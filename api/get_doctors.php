<?php
include('db.php');

// Fetch doctors for booking form
$query = mysqli_query($con, "select username, spec, docFees from doctb");
$doctors = [];
while ($row = mysqli_fetch_assoc($query)) {
    $doctors[] = $row;
}
echo json_encode(['success' => true, 'doctors' => $doctors]);
?>
