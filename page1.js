document.getElementById("forget").addEventListener("click", function() {
  window.location.href = "forgetPass.html";
});


function handleLogin(event) {
  event.preventDefault();

  let username = document.querySelector("#loginname").value.trim();
  let password = document.querySelector("#password").value.trim();

  if (!username || !password) {
    alert("Please fill all fields");
    return;
  }

  let url = "https://script.google.com/macros/s/AKfycbxHJz8H-rWBfIFCVhHBCVNB1FsIx0G4030xH4ulld8L1DlgnkE7DlHZVDr_50udnlY2oQ/exec" + "?action=login&username=" + username + "&password=" + password;

  fetch(url)
  .then(res => res.json())
  .then(data => {

    if (data.status === "success") {

      if (data.role === "admin") {
        window.location.href = "admin.html";
      } 
      else {
        window.location.href = "page2.html";
      }

    } else {
      alert("Invalid login ❌");
    }

  })
  .catch(err => {
    console.error(err);
    alert("Error connecting to server");
  });
}