<?php
include("db.php");
session_start();

$data = json_decode(file_get_contents("php://input"), true);
if ($data) {
    $_POST = $data;
}

if(isset($_POST['fname'])){
	$fname=$_POST['fname'];
    $lname=$_POST['lname'];
    $gender=$_POST['gender'];
    $email=$_POST['email'];
    $contact=$_POST['contact'];
	$password=$_POST['password'];
    $cpassword=$_POST['cpassword'];
  
  if($password==$cpassword){
  	$query="insert into patreg(fname,lname,gender,email,contact,password,cpassword) values ('$fname','$lname','$gender','$email','$contact','$password','$cpassword');";
    $result=mysqli_query($con,$query);
    if($result){
        $_SESSION['username'] = $fname." ".$lname;
        $_SESSION['fname'] = $fname;
        $_SESSION['lname'] = $lname;
        $_SESSION['gender'] = $gender;
        $_SESSION['contact'] = $contact;
        $_SESSION['email'] = $email;
        
        echo json_encode([
            "success" => true, 
            "message" => "Registration successful", 
            "role" => "patient"
        ]);
    } else {
        echo json_encode(["success" => false, "message" => "Registration failed: " . mysqli_error($con)]);
    }
  }
  else{
    echo json_encode(["success" => false, "message" => "Passwords do not match"]);
  }
} else {
    echo json_encode(["success" => false, "message" => "Missing data"]);
}
?>
