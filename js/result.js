//checkLogin();  redirect if not logged in

let students = JSON.parse(localStorage.getItem("students")) || [];
let select = document.getElementById("studentSelect");

students.forEach((student,index)=>{
    let option = document.createElement("option");
    option.value = index;
    option.textContent = `${student.name} (${student.roll})`;
    select.appendChild(option);
});

select.addEventListener("change", function(){
    let index = this.value;
    let student = students[index];
    if(!student) return;

    document.getElementById("studentName").textContent = student.name;
    document.getElementById("vp").textContent = student.subjects.vp;
    document.getElementById("os").textContent = student.subjects.os;
    document.getElementById("hci").textContent = student.subjects.hci;
    document.getElementById("wt").textContent = student.subjects.wt;
    document.getElementById("ca").textContent = student.subjects.ca;
    document.getElementById("fm").textContent = student.subjects.fm;

    document.getElementById("total").textContent = student.total;
    document.getElementById("obtained").textContent = student.obtained;
    document.getElementById("grade").textContent = student.grade;
    document.getElementById("gpa").textContent = student.gpa;
});

function calculateCGPA(){
    let semesters = [];
    for(let i=1;i<=6;i++){
        let val = Number(document.getElementById(`sem${i}`).value);
        if(!isNaN(val) && val!=0) semesters.push(val);
    }
    let total = semesters.reduce((a,b)=>a+b,0);
    let cgpa = semesters.length>0 ? total/semesters.length : 0;
    document.getElementById("cgpaResult").textContent = cgpa.toFixed(2);
}

window.calculateCGPA = calculateCGPA;