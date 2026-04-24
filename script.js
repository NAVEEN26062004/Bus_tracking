const baseURL = "https://script.google.com/macros/s/AKfycbys_TyYHMRcr8pDaRSC8_RW8h_OO8iB2YrQU7tRcDBmGWSp8FeFT7_OgEdP508n3JW0/exec";

let sheets = [];
let index = 0;

// 🔹 Get all sheets dynamically
async function getSheets() {
  try {
    const res = await fetch(baseURL + "?list=true");
    sheets = await res.json();

    if (sheets.length === 0) {
      document.getElementById("sheetTitle").innerText = "No Bus Data Found";
      return;
    }

    loadData(sheets[index]);

  } catch (err) {
    console.error("Sheet Load Error:", err);
  }
}

async function loadData(sheet) {
  try {
    const res = await fetch(baseURL + "?sheet=" + sheet);
    const data = await res.json();

    document.getElementById("sheetTitle").innerText = "Fleet Number " + sheet;

    // ✅ Get header row (row 0)
    let headers = data[0];

    // 🔹 Build table header dynamically
    let headerHTML = "<tr>";
    for (let i = 0; i < headers.length; i++) {
      headerHTML += "<th>" + headers[i] + "</th>";
    }
    headerHTML += "</tr>";

    document.querySelector("thead").innerHTML = headerHTML;

    // 🔹 Build table rows
    let rows = "";

    for (let i = 1; i < data.length; i++) {

      let t1 = data[i][1] ? new Date(data[i][1]).toLocaleString("en-IN") : "";
      let t2 = data[i][2] ? new Date(data[i][2]).toLocaleString("en-IN") : "";
      let t3 = data[i][4] ? new Date(data[i][4]).toLocaleString("en-IN") : "";
      let t4 = data[i][5] ? new Date(data[i][5]).toLocaleString("en-IN") : "";

      rows += `<tr>
        <td>${data[i][0]}</td>
        <td>${t1}</td>
        <td>${t2}</td>
        <td>${data[i][3]}</td>
        <td>${t3}</td>
        <td>${t4}</td>
        <td>${data[i][6]}</td>
      </tr>`;
    }

    document.getElementById("tableBody").innerHTML = rows;

  } catch (err) {
    console.error("Data Load Error:", err);
  }
}
// 🔹 Slide controls
function nextSlide() {
  index = (index + 1) % sheets.length;
  loadData(sheets[index]);
}

function prevSlide() {
  index = (index - 1 + sheets.length) % sheets.length;
  loadData(sheets[index]);
}

// 🔹 Auto slide every 5 sec
setInterval(nextSlide, 5000);

// 🔹 Start
getSheets();