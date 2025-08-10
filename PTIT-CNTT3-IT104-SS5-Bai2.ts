class Student {
    id: number;
    age: number;
    email: string;

    constructor(id: number, age: number, email: string) {
        this.id = id;
        this.age = age;
        this.email = email;
    }

    // Phương thức in thông tin sinh viên
    printInfo(): void {
        console.log(`ID: ${this.id}, Age: ${this.age}, Email: ${this.email}`);
    }
}

// Mảng chứa sinh viên
const students: Student[] = [];

// Tạo các đối tượng sinh viên và thêm vào mảng
students.push(new Student(1, 20, "sv1@example.com"));
students.push(new Student(2, 21, "sv2@example.com"));
students.push(new Student(3, 19, "sv3@example.com"));

// Duyệt mảng và in thông tin
for (const student of students) {
    student.printInfo();
}