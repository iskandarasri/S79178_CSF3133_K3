function checkMark() {
    const name = document.forms["gradeForm"]["name"].value.trim();
    const markRaw = document.forms["gradeForm"]["mark"].value.trim();

    if (name === "") { alert("Name must be filled out."); return false; }
    // empty mark check
    if (markRaw === "") { alert("Mark field cannot be empty."); return false; }
    if (isNaN(markRaw)) { alert("Please enter a valid numeric value."); return false; }

    const mark = parseInt(markRaw, 10);
    if (mark < 0 || mark > 100) { alert("Mark must be between 0 and 100."); return false; }

    let grade;
    if (mark >= 80) grade = "A";
    else if (mark >= 65) grade = "B";
    else if (mark >= 50) grade = "C";
    else grade = "F";

    const resultEl = document.getElementById("result");
    resultEl.innerHTML = name + " got grade " + grade;

    // colour depends on grade (green A/B, orange C, red F)
    if (grade === "A" || grade === "B") resultEl.style.color = "green";
    else if (grade === "C")             resultEl.style.color = "orange";
    else                                resultEl.style.color = "red";

    // show date/time checked
    document.getElementById("checkedOn").innerHTML = "Checked on: " + new Date();

    return false;
}

// random Mark button – put random whole number 0–100 in mark field
function randomMark() {
    document.getElementById("mark").value = Math.floor(Math.random() * 101);
}

function showTable() {
    const grades = ["A", "B", "C", "F"];
    const ranges = ["80-100", "65-79", "50-64", "0-49"];
    let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";
    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }
    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}