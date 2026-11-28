// Error 2 (grade.js, Line 9):    `isNaN(mark)` returns FALSE for an empty string
//                                (because "" coerces to 0). So an empty mark is
//                                never caught here. An explicit empty check is
//                                needed BEFORE the isNaN check.
//
// Error 3 (grade.js, Line 14):   `if (mark < 0 && mark > 100)` can NEVER be true
//                                (a number cannot be both < 0 AND > 100). It must
//                                use OR: `mark < 0 || mark > 100`.
//
// Error 4 (grade.js, Line 28–31): The form submits normally, so the page reloads
//                                and the result disappears immediately. The function
//                                must `return false` so the browser does not submit
//                                the form, and the result stays visible.
//
// Error 5 (grade.js, Line 38):   The for loop starts at `i = 1`, which skips the
//                                first grade ("A"). It must start at `i = 0` so all
//                                four grades (A, B, C, F) appear.
//
// Error 6 (grade.js, Line 2–3):  `.value` is not trimmed, so a name of only spaces
//                                ("   ") passes the empty check. Use `.trim()`.
//
// Error 7 (grade.js, Line 13):   `parseInt(mark)` without a radix can misparse some
//                                strings (e.g. "08"). Use `parseInt(mark, 10)`.
//
// Error 8 (grade.js, Line 28):   The result colour is hard-coded to "green" for
//                                every grade, including F. (Kept as-is for Part 1
//                                since colour-by-grade is a Part 2 extension — but
//                                noted here as a logical flaw.)

function checkMark() {
    const name = document.forms["gradeForm"]["name"].value.trim();
    const markRaw = document.forms["gradeForm"]["mark"].value.trim();

    if (name === "") { alert("Name must be filled out."); return false; }
    if (markRaw === "") { alert("Please enter a valid numeric value."); return false; }
    if (isNaN(markRaw)) { alert("Please enter a valid numeric value."); return false; }

    const mark = parseInt(markRaw, 10);

    if (mark < 0 || mark > 100) { alert("Mark must be between 0 and 100."); return false; }

    let grade;
    if (mark >= 80) grade = "A";
    else if (mark >= 65) grade = "B";
    else if (mark >= 50) grade = "C";
    else grade = "F";

    document.getElementById("result").innerHTML = name + " got grade " + grade;
    document.getElementById("result").style.color = "green";
    return false;
}

function showTable() {
    const grades = ["A", "B", "C", "F"];
    const ranges = ["80-100", "65-79", "50-64", "0-49"];
    let tableHTML = "<table>";
    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }
    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}