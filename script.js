function evaluateGrade() {

    let name = document.getElementById("studentName").value;
    let grade1 = parseFloat(document.getElementById("grade1").value);
    let grade2 = parseFloat(document.getElementById("grade2").value);
    let grade3 = parseFloat(document.getElementById("grade3").value);

    let average = (grade1 + grade2 + grade3) / 3;
    let remark = "";

    if (average >= 90 && average <= 100) {
        remark = "Excellent";
    } else if (average >= 85) {
        remark = "Very Good";
    } else if (average >= 80) {
        remark = "Good";
    } else if (average >= 75) {
        remark = "Passed";
    } else {
        remark = "Failed";
    }

   document.getElementById("output").innerHTML = `
<h3>Student Report</h3>
<hr><br>

<b>👤 Student:</b> ${name}<br><br>

<b>📊 Average:</b> ${average.toFixed(2)}<br><br>

<b>🏅 Remark:</b> ${remark}
`;
}