var Vehicle = /** @class */ (function () {
    function Vehicle(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    // Phương thức in thông tin
    Vehicle.prototype.printInfo = function () {
        console.log("ID: ".concat(this.id));
        console.log("T\u00EAn: ".concat(this.name));
        console.log("N\u0103m s\u1EA3n xu\u1EA5t: ".concat(this.year));
        console.log("H\u00E3ng: ".concat(this.company));
    };
    return Vehicle;
}());
// Tạo đối tượng Vehicle
var vehicle = new Vehicle(101, "Hiếu", 2006, "ABC");
// In thông tin
vehicle.printInfo();