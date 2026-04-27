export type Grade = {
  id: number;
  studentId: number;
  courseId: number;
  grade: "A" | "B" | "C" | "D" | "E" | "F";
  feedback: string;
  created: string;
  updated: string;
};
