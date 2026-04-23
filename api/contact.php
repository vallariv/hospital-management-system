<?php
include('db.php');
$data = json_decode(file_get_contents("php://input"), true);

if($data) {
	$name = $data['name'];
	$email = $data['email'];
	$contact = $data['contact'];
	$message = $data['message'];

	$query="insert into contact(name,email,contact,message) values('$name','$email','$contact','$message');";
	$result = mysqli_query($con,$query);
	
	if($result)
    {
    	echo json_encode(['success' => true, 'message' => 'Message sent successfully!']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to send message']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'No data received']);
}
?>
