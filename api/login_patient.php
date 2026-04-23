<?php
include("db.php");
session_start();

$data = json_decode(file_get_contents("php://input"), true);
if ($data) {
    $_POST = $data;
}

if(isset($_POST['email']) && isset($_POST['password'])){
	$email=$_POST['email'];
	$password=$_POST['password']; // React will send 'password', mapped to password2 in logic if needed, but let's use standard names
	
    // Original code used 'password2' for patient login in func.php, let's check
    // func.php line 6: $password=$_POST['password2'];
    // So if React sends 'password2', it works. I will expect React to send 'password' and map it here.
    
	$query="select * from patreg where email='$email' and password='$password';";
	$result=mysqli_query($con,$query);
	if(mysqli_num_rows($result)==1)
	{
		$row=mysqli_fetch_array($result,MYSQLI_ASSOC);
        $_SESSION['pid'] = $row['pid'];
        $_SESSION['username'] = $row['fname']." ".$row['lname'];
        $_SESSION['fname'] = $row['fname'];
        $_SESSION['lname'] = $row['lname'];
        $_SESSION['gender'] = $row['gender'];
        $_SESSION['contact'] = $row['contact'];
        $_SESSION['email'] = $row['email'];
        
        require_once 'jwt_helper.php';
        $tokenPayload = [
            "pid" => $row['pid'],
            "role" => "patient",
            "email" => $row['email'],
             "name" => $row['fname']." ".$row['lname']
        ];
        $token = JWTHelper::generateToken($tokenPayload);
        
        echo json_encode([
            "success" => true, 
            "message" => "Login successful", 
            "role" => "patient",
            "token" => $token,
            "user" => [
                "pid" => $row['pid'],
                "fname" => $row['fname'],
                "lname" => $row['lname'],
                "email" => $row['email'],
                "contact" => $row['contact']
            ]
        ]);
	}
    else {
        echo json_encode(["success" => false, "message" => "Invalid Username or Password"]);
    }
} else {
     echo json_encode(["success" => false, "message" => "Missing credentials"]);
}
?>
