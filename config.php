<?php

$conn = new mysqli("localhost","root","","campus_problem_reporting");

if($conn->connect_error){
die("Connection failed: ".$conn->connect_error);
}

?>