var Employee = /** @class */ (function () {
    function Employee(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    // Phương thức in thông tin
    Employee.prototype.printInfo = function () {
        console.log("T\u00EAn: ".concat(this.name));
        console.log("C\u00F4ng ty: ".concat(this.company));
        console.log("S\u0110T: ".concat(this.phone));
    };
    return Employee;
}());
// Tạo đối tượng Employee
var emp = new Employee("Đỗ Chung Hiếu", "ABC", "0982218913");
// Gọi phương thức in thông tin
emp.printInfo();