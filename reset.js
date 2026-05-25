const BASE_URL = "https://script.google.com/macros/s/AKfycbxHJz8H-rWBfIFCVhHBCVNB1FsIx0G4030xH4ulld8L1DlgnkE7DlHZVDr_50udnlY2oQ/exec";

function resetPassword() {
  let isVerified = localStorage.getItem("isVerified");
  let email = localStorage.getItem("email");
  let newpass = document.querySelector("#newpass").value.trim();

  if (isVerified !== "true") {
    alert("First verify OTP ❗");
    return;
  }

  if (!newpass) {
    alert("Enter new password ❗");
    return;
  }

  let formData = new FormData();
  formData.append("action", "resetPassword");
  formData.append("email", email);
  formData.append("newpassword", newpass);

  fetch(BASE_URL, {
    method: "POST",
    body: formData
  })
  .then(res => res.text())
  .then(data => {
    alert(data);

    // cleanup
    localStorage.removeItem("isVerified");
    localStorage.removeItem("email");

    window.location.href = "login.html";
  })
  .catch(err => {
    console.error(err);
    alert("Error resetting password ❌");
  });
}