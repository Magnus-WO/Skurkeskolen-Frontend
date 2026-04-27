import {
  getAllStudents,
  postStudent,
  deleteStudent,
  resetStudents,
  editStudent,
} from "./api/student.api";
import type { Student, NewStudent } from "./types/student.type";

const addStudentText = document.getElementById(
  "add-student-txt",
) as HTMLInputElement;

const addAddresseText = document.getElementById(
  "add-address-txt",
) as HTMLInputElement;

let studentsList = document.querySelector("#students") as HTMLElement;

const resetBtn = document.querySelector(".reset-btn") as HTMLButtonElement;

const addStudentForm = document.querySelector(
  ".add-student-form",
) as HTMLFormElement;

addStudentForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  await addStudent();
});

// addStudentBtn.addEventListener("click", addStudent);

document.addEventListener("DOMContentLoaded", showStudents);

resetBtn.addEventListener("click", async () => {
  const status: number = await resetStudents();
  if (status === 200) {
    updateStudentsArray();
    showStudents();
  }
});

async function updateStudentsArray() {
  const students: Student[] = await getAllStudents();
  return students;
}

async function showStudents() {
  const students = await updateStudentsArray();
  studentsList.innerHTML = "";
  for (const student of students) {
    const articleElement: HTMLElement = document.createElement("article");
    articleElement.innerHTML = `Vår student ${student.name} har studentnummer ${student.id} og bor i ${student.address}.`;

    // Slette
    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = `Slett <strong>${student.name}</strong>`;
    deleteBtn.classList.add("delete-student-btn");

    deleteBtn.addEventListener("click", async () => {
      await deleteStudent(student.id);
      articleElement.remove();
    });

    // Redigere
    const editForm = document.createElement("form");
    const editName = document.createElement("input");
    const submitEditForm = document.createElement("button");

    editName.type = "text";
    editName.required = true;
    editName.placeholder = "Navn";

    submitEditForm.type = "submit";
    submitEditForm.innerText = `Rediger ${student.name}`;

    editForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      await editStudent(student.id, { name: editName.value });
      updateStudentsArray();
      showStudents();
    });

    editForm.append(editName, submitEditForm);
    articleElement.append(deleteBtn, editForm);

    studentsList.appendChild(articleElement);
  }
}

function addStudent() {
  const addStudentTxtValue = addStudentText.value;
  const addAdressTextValue = addAddresseText.value;
  if (!addStudentTxtValue) {
    alert("Du må neste skrive inn noe i tekst-feltet as");
  } else {
    const newStudent: NewStudent = {
      age: 0,
      name: addStudentTxtValue,
      address: addAdressTextValue,
      description: "",
    };

    postStudent(newStudent);
    updateStudentsArray();
    showStudents();
  }
}
