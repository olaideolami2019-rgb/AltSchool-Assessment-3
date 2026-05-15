const studentName = document.getElementById("studentName");
const studentGrade = document.getElementById("studentGrade");
const addBtn = document.getElementById("addBtn");
const studentList = document.getElementById("studentList");
const averageGrade = document.getElementById("averageGrade");

let students = JSON.parse(localStorage.getItem("students")) || [];

// Display students when page loads
displayStudents();

addBtn.addEventListener("click", function () {

  const name = studentName.value.trim();
  const grade = Number(studentGrade.value);

  // Validation
  if (name === "") {
    alert("Student name cannot be empty");
    return;
  }

  if (isNaN(grade) || grade < 0 || grade > 100) {
    alert("Grade must be between 0 and 100");
    return;
  }

  // Create student object
  const student = {
    id: Date.now(),
    name: name,
    grade: grade
  };

  // Add to array
  students.push(student);

  // Save to localStorage
  saveToLocalStorage();

  // Display updated list
  displayStudents();

  // Clear input fields
  studentName.value = "";
  studentGrade.value = "";
});

function displayStudents() {

  studentList.innerHTML = "";

  const average = calculateAverage();

  students.forEach(function(student) {

    const row = document.createElement("tr");

    // Highlight above-average students
    if (student.grade > average) {
      row.classList.add("above-average");
    }

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.grade}</td>
      <td>
        <button onclick="deleteStudent(${student.id})">
          Delete
        </button>
      </td>
    `;

    studentList.appendChild(row);
  });

  averageGrade.textContent =
    `Average Grade: ${average.toFixed(2)}`;
}

function calculateAverage() {

  if (students.length === 0) {
    return 0;
  }

  let total = 0;

  students.forEach(function(student) {
    total += student.grade;
  });

  return total / students.length;
}

function deleteStudent(id) {

  students = students.filter(function(student) {
    return student.id !== id;
  });

  saveToLocalStorage();

  displayStudents();
}

function saveToLocalStorage() {
  localStorage.setItem("students", JSON.stringify(students));
}