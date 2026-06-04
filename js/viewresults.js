//checkLogin();  redirect if not logged in

let students = JSON.parse(localStorage.getItem("students")) || [];
let tableBody = document.getElementById("resultsBody");

function displayStudents() {
    tableBody.innerHTML = "";

    students.forEach((student, index) => {
        let row = `
        <tr>
            <td>${student.roll}</td>
            <td>${student.name}</td>
            <td>${student.obtained}</td>
            <td>${student.total}</td>
            <td>${student.grade}</td>
            <td>${student.gpa}</td>
            <td>
                <button class="edit-btn" onclick="editStudent(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>`;
        tableBody.innerHTML += row;
    });
}

function deleteStudent(index) {
    if(confirm("Are you sure you want to delete this record?")){
        students.splice(index, 1);
        localStorage.setItem("students", JSON.stringify(students));
        displayStudents();
    }
}

function editStudent(index){
    localStorage.setItem("editStudent", JSON.stringify(students[index]));
    window.location.href = "addstudent.html";
}

displayStudents();