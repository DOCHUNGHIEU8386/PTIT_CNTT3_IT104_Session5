class Vehicle {
    public name: string;          // Truy cập mọi nơi
    protected year: number;       // Chỉ trong class và class con
    private company: string;      // Chỉ trong class
    public readonly id: number;   // Chỉ đọc, không thể thay đổi sau khi khởi tạo

    constructor(id: number, name: string, year: number, company: string) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

    // Phương thức in thông tin
    public printInfo(): void {
        console.log(`ID: ${this.id}`);
        console.log(`Tên: ${this.name}`);
        console.log(`Năm sản xuất: ${this.year}`);
        console.log(`Hãng: ${this.company}`);
    }
}

// Tạo đối tượng Vehicle
const vehicle = new Vehicle(101, "Hiếu", 2006, "ABC");

// In thông tin
vehicle.printInfo();