<?php
session_start();

$conn = new mysqli("localhost","root","","campus_problem_reporting");

if($conn->connect_error){
    die("Connection failed: ".$conn->connect_error);
}

$username = $_POST['username'];
$password = $_POST['password'];

$stmt = $conn->prepare("SELECT * FROM users WHERE username=? AND password=?");
$stmt->bind_param("ss",$username,$password);
$stmt->execute();

$result = $stmt->get_result();

if($result->num_rows == 1){

    $_SESSION['user']=$username;

    header("Location: page2.php");
    exit();

}
else{

    session_destroy();

    echo "<script>
    alert('Invalid Username or Password');
    window.location.href='page1.html';
    </script>";

}

$conn->close();
?>