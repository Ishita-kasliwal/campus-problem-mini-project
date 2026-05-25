function loadData() {
  fetch("https://script.google.com/macros/s/AKfycbxHJz8H-rWBfIFCVhHBCVNB1FsIx0G4030xH4ulld8L1DlgnkE7DlHZVDr_50udnlY2oQ/exec?action=getComplaint")
    .then(res => res.json())
    .then(data => {

      let table = document.getElementById("dataTable");
      table.innerHTML = "";

      data.forEach(item => {
        table.innerHTML += `
          <tr>
            <td>${item.id}</td>
            <td>${item.user}</td>
            <td>${item.issue}</td>
            <td>${item.status}</td>
          </tr>
        `;
      });

    })
    .catch(err => {
      console.log(err);
      alert("Data is not loaded");
    });
}