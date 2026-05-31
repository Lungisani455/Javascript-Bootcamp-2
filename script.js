// Apply basic page styling
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.margin = "20px";

// Select elements
const form = document.getElementById("gradeForm");
const resultDiv = document.getElementById("result");

// Style form and result area
form.style.marginBottom = "20px";
resultDiv.style.fontWeight = "bold";
resultDiv.style.marginTop = "10px";

// Create results table dynamically
const resultsTable = document.createElement("table");
resultsTable.style.borderCollapse = "collapse";
resultsTable.style.width = "70%";
resultsTable.style.marginTop = "20px";
resultsTable.style.textAlign = "center";
resultsTable.style.fontFamily = "Arial, sans-serif";

// Header row
const headerRow = document.createElement("tr");
["Name", "Mark", "Status", "Grade"].forEach(text => {
  const th = document.createElement("th");
  th.textContent = text;
  th.style.border = "1px solid #ccc";
  th.style.padding = "8px";
  th.style.backgroundColor = "#f2f2f2";
  th.style.fontWeight = "bold";
  headerRow.appendChild(th);
});
resultsTable.appendChild(headerRow);

// Add table to page
document.body.appendChild(resultsTable);

// Handle form submission
form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const mark = parseInt(document.getElementById("studentMark").value);

  // Validation
  if (!name || isNaN(mark) || mark < 0 || mark > 100) {
    resultDiv.textContent = " Invalid input. Please enter a valid name and mark (0–100).";
    resultDiv.style.color = "red";
    return;
  }

  // Grading logic
  let grade, status, color;
  if (mark >= 80) {
    grade = "Distinction"; status = "PASS"; color = "#c8e6c9";
  } else if (mark >= 65) {
    grade = "Merit"; status = "PASS"; color = "#dcedc8";
  } else if (mark >= 50) {
    grade = "Pass"; status = "PASS"; color = "#fff9c4";
  } else {
    grade = "Fail"; status = "FAIL"; color = "#ffcdd2";
  }

  // Display result message
  resultDiv.textContent = `${name} - ${status} (${grade})`;
  resultDiv.style.color = status === "PASS" ? "green" : "red";

  // Add new row to table
  const tr = document.createElement("tr");

  [name, mark, status, grade].forEach(text => {
    const td = document.createElement("td");
    td.textContent = text;
    td.style.border = "1px solid #ccc";
    td.style.padding = "8px";
    td.style.backgroundColor = color;
    tr.appendChild(td);
  });

  resultsTable.appendChild(tr);

  form.reset();
});