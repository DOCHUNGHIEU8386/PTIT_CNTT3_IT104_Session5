var Student = /** @class */ (function () {
    function Student(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    // Phương thức in thông tin sinh viên
    Student.prototype.printInfo = function () {
        console.log("ID: ".concat(this.id, ", Age: ").concat(this.age, ", Email: ").concat(this.email));
    };
    return Student;
}());
// Mảng chứa sinh viên
var students = [];
// Tạo các đối tượng sinh viên và thêm vào mảng
students.push(new Student(1, 20, "sv1@example.com"));
students.push(new Student(2, 21, "sv2@example.com"));
students.push(new Student(3, 19, "sv3@example.com"));
// Duyệt mảng và in thông tin
for (var _i = 0, students_1 = students; _i < students_1.length; _i++) {
    var student = students_1[_i];
    student.printInfo();
}