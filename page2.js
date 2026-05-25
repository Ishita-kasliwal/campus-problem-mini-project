function submitComplaint(event) {
  event.preventDefault();

  let safety = document.querySelector("#safety_security").value;
  let infra = document.querySelector("#infrastructure_maintenance").value;
  let academic = document.querySelector("#academic_and_administrative").value;
  let housing = document.querySelector("#residential_housing").value;
  let social = document.querySelector("#social_mental_health_problem").value;
  let campus = document.querySelector("#campus_services_andoperations").value;

  let extra = document.querySelector("#ext_prob").value;
  let area = document.querySelector("#area").value;

  let problem = `Safety:${safety}, Infra:${infra}, Academic:${academic}, Housing:${housing}, Social:${social}, Campus:${campus}, Area:${area}, Extra:${extra}`;

  let name = "user";

   let formData = new FormData();
  formData.append("action", "complaint");
  formData.append("name", name);
  formData.append("problem", problem);

  let url = "https://script.google.com/macros/s/AKfycbxHJz8H-rWBfIFCVhHBCVNB1FsIx0G4030xH4ulld8L1DlgnkE7DlHZVDr_50udnlY2oQ/exec"
    + "?action=complaint"
    + "&name=" + encodeURIComponent(name)
    + "&problem=" + encodeURIComponent(problem);

  fetch(url)
  .then(res => res.text())
  .then(data => {
    console.log("Server:", data);

    if (data.trim() === "saved") {
      window.location.href = "submit.html";
    } else {
      alert("Submission failed ❌");
    }
  })
  .catch(err => {
    console.error(err);
    alert("Server error ❌");
  });
}