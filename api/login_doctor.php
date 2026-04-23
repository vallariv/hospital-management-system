<?php
include("db.php");
session_start();

$data = json_decode(file_get_contents("php://input"), true);
if ($data) {
    $_POST = $data;
}

if(isset($_POST['username']) && isset($_POST['password'])){
	$dname=$_POST['username']; // Mapped from username3
	$dpass=$_POST['password']; // Mapped from password3
	
	$query="select * from doctb where username='$dname' and password='$dpass';";
	$result=mysqli_query($con,$query);
	if(mysqli_num_rows($result)==1)
	{
        $row=mysqli_fetch_array($result,MYSQLI_ASSOC);
        $_SESSION['dname']=$row['username'];
        
        require_once 'jwt_helper.php';
        $tokenPayload = [
            "doctor" => $row['username'],
            "role" => "doctor",
            "email" => $row['email']
        ];
        $token = JWTHelper::generateToken($tokenPayload);

        echo json_encode([
            "success" => true, 
            "message" => "Login successful", 
            "role" => "doctor",
            "token" => $token,
            "user" => [
                "username" => $row['username'],
                "email" => $row['email'],
                "spec" => $row['spec']
            ]
        ]);
	}
	else{
        echo json_encode(["success" => false, "message" => "Invalid Username or Password"]);
    }
} else {
     echo json_encode(["success" => false, "message" => "Missing credentials"]);
}
?>
