let students = JSON.parse(localStorage.getItem("students")) || [];

displayStudents();

document.getElementById("studentForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let subject = document.getElementById("subject").value;
    let marks = document.getElementById("marks").value;

    students.push({name, roll, subject, marks});
    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
    document.getElementById("studentForm").reset();
});

function displayStudents(){
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((s, index) => {
        table.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.roll}</td>
            <td>${s.subject}</td>
            <td>${s.marks}</td>
            <td>
                <button onclick="editStudent(${index})">Edit</button>
                <button onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>`;
    });
}

function deleteStudent(index){
    students.splice(index,1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}

function editStudent(index){
    let s = students[index];

    document.getElementById("name").value = s.name;
    document.getElementById("roll").value = s.roll;
    document.getElementById("subject").value = s.subject;
    document.getElementById("marks").value = s.marks;

    students.splice(index,1);
}
