import { type NewStudent, type Student } from "../types/student.type";

// Hente alle studenter
export async function getAllStudents(): Promise<Student[]> {
  try {
    const response: Response = await fetch(
      "http://localhost:3000/api/students",
    );

    if (!response.ok) {
      throw new Error("Kunne ikke hente data. Feilkode" + response.status);
    }
    const data: Student[] = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
}

// Hente student
export async function getstudent(id: number): Promise<Student> {
  try {
    const response: Response = await fetch(
      `http://localhost:3000/api/students/${id}`,
    );

    if (!response.ok) {
      throw new Error(`Kunne ikke hente data. Feilkode:${response.status}`);
    }

    const data: Student = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
}
// Legge til student
export async function postStudent(x: NewStudent): Promise<Student> {
  try {
    const response: Response = await fetch(
      `http://localhost:3000/api/students`,
      {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Authorization: "Bearer 12345",
        },
        body: JSON.stringify(x),
      },
    );

    const data: Student = await response.json();

    return data;
  } catch (error) {
    throw error;
  }
}

// Slett student
export async function deleteStudent(id: number): Promise<void> {
  const response: Response = await fetch(
    `http://localhost:3000/api/students/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: "Bearer 12345",
      },
    },
  );
}

export async function resetStudents(): Promise<number> {
  try {
    const response: Response = await fetch("http://localhost:3000/api/reset", {
      method: "POST",
      headers: {
        Authorization: "Bearer 12345",
      },
    });
    if (!response.ok) {
      throw new Error("Noe gikk scheise");
    }
    return response.status;
  } catch (error) {
    throw error;
  }
}

export async function editStudent(
  id: number,
  data: Partial<Student>,
): Promise<void> {
  try {
    const response: Response = await fetch(
      `http://localhost:3000/api/students/${id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer 12345",
        },
        body: JSON.stringify(data),
      },
    );

    if (!response.ok) {
      throw new Error("Dette gikk ått skogen");
    }
  } catch (error) {
    console.error("Det har oppstått en feil", error);
  }
}
