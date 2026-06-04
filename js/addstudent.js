//checkLogin();  redirect if not logged in

let students = JSON.parse(localStorage.getItem("students")) || [];

// Populate form if editing
let editStudent = JSON.parse(localStorage.getItem("editStudent"));
if (editStudent) {
    document.getElementById("studentName").value = editStudent.name;
    document.getElementById("rollNumber").value = editStudent.roll;
    document.getElementById("vp").value = editStudent.subjects.vp;
    document.getElementById("os").value = editStudent.subjects.os;
    document.getElementById("hci").value = editStudent.subjects.hci;
    document.getElementById("wt").value = editStudent.subjects.wt;
    document.getElementById("ca").value = editStudent.subjects.ca;
    document.getElementById("fm").value = editStudent.subjects.fm;
    document.getElementById("totalMarks").value = editStudent.total;
    document.getElementById("obtainedMarks").value = editStudent.obtained;
    document.getElementById("grade").value = editStudent.grade;
    document.getElementById("gpa").value = editStudent.gpa;

    localStorage.removeItem("editStudent");
}

// Calculate Result
function calculateResult() {
    let vp = Number(document.getElementById("vp").value) || 0;
    let os = Number(document.getElementById("os").value) || 0;
    let hci = Number(document.getElementById("hci").value) || 0;
    let wt = Number(document.getElementById("wt").value) || 0;
    let ca = Number(document.getElementById("ca").value) || 0;
    let fm = Number(document.getElementById("fm").value) || 0;

    let obtained = vp + os + hci + wt + ca + fm;
    let total = 480;
    let percentage = (obtained / total) * 100;

    let grade = "";
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";
    else if (percentage >= 50) grade = "D";
    else grade = "F";

    let gpa = 0;
    if (percentage >= 90) gpa = 4.0;
    else if (percentage >= 80) gpa = 3.7;
    else if (percentage >= 70) gpa = 3.0;
    else if (percentage >= 60) gpa = 2.0;
    else if (percentage >= 50) gpa = 1.0;
    else gpa = 0;

    document.getElementById("totalMarks").value = total;
    document.getElementById("obtainedMarks").value = obtained;
    document.getElementById("grade").value = grade;
    document.getElementById("gpa").value = gpa.toFixed(2);
}

// Save Data
document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("studentName").value.trim();
    let roll = document.getElementById("rollNumber").value.trim();
    if(!name || !roll){
        alert("Please fill all fields!");
        return;
    }

    let student = {
        name: name,
        roll: roll,
        subjects: {
            vp: document.getElementById("vp").value,
            os: document.getElementById("os").value,
            hci: document.getElementById("hci").value,
            wt: document.getElementById("wt").value,
            ca: document.getElementById("ca").value,
            fm: document.getElementById("fm").value
        },
        total: document.getElementById("totalMarks").value,
        obtained: document.getElementById("obtainedMarks").value,
        grade: document.getElementById("grade").value,
        gpa: document.getElementById("gpa").value
    };

    students.push(student);
    localStorage.setItem("students", JSON.stringify(students));

    alert("Student Result Saved Successfully!");
    document.getElementById("studentForm").reset();
});