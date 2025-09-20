// Define variables with types
let studentId: number = 1;
let studentName: string = "Alice";
let studentAge: number = 20;

// Interface for Student
interface Student {
  id: number;
  name: string;
  age: number;
}

// Function with typed arguments and return type
function createStudent(id: number, name: string, age: number): Student {
  return { id, name, age };
}

// Example usage
const student: Student = createStudent(studentId, studentName, studentAge);
console.log(student);