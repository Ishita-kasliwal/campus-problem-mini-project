<?php

include("config.php");

$category=$_POST['category'];
$area=$_POST['address'];
$description=$_POST['other_problem'];

$sql="INSERT INTO complaints(category,area,description)
VALUES('$category','$area','$description')";

if($conn->query($sql)==TRUE){

echo "<script>
alert('Complaint Submitted Successfully');
window.location.href='dashboard.php';
</script>";

}
else{

echo "Error ".$conn->error;

}

?>