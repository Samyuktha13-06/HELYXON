// Define variables with types
var studentId = 1;
var studentName = "Alice";
var studentAge = 20;
// Function with typed arguments and return type
function createStudent(id, name, age) {
    return { id: id, name: name, age: age };
}
// Example usage
var student = createStudent(studentId, studentName, studentAge);
console.log(student);
