<?php
include("db.php");
session_start();

$data = json_decode(file_get_contents("php://input"), true);
if ($data) {
    $_POST = $data;
}

if(isset($_POST['username']) && isset($_POST['password'])){
	$username=$_POST['username']; // Mapped from username1
	$password=$_POST['password']; // Mapped from password2
	
	$query="select * from admintb where username='$username' and password='$password';";
	$result=mysqli_query($con,$query);
	if(mysqli_num_rows($result)==1)
	{
		$_SESSION['username']=$username;
        $row = mysqli_fetch_assoc($result); // Fetch the row data
        require_once 'jwt_helper.php';
        $tokenPayload = [
            "username" => $row['username'],
            "role" => "admin"
        ];
        $token = JWTHelper::generateToken($tokenPayload);

        echo json_encode([
            "success" => true, 
            "message" => "Login successful", 
            "role" => "admin",
            "token" => $token,
            "user" => [
                "username" => $row['username']
            ]
        ]);
	}
	else
    {
		echo json_encode(["success" => false, "message" => "Invalid Username or Password"]);
    }
} else {
     echo json_encode(["success" => false, "message" => "Missing credentials"]);
}
?>
