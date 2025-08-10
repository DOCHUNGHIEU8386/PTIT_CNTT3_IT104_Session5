class Employee {
    public name: string;     
    protected company: string; 
    private phone: string;   

    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    // Phương thức in thông tin
    public printInfo(): void {
        console.log(`Tên: ${this.name}`);
        console.log(`Công ty: ${this.company}`);
        console.log(`SĐT: ${this.phone}`);
    }
}

// Tạo đối tượng Employee
const emp = new Employee("Đỗ CHung Hiếu", "ABC", "0982218913");

// Gọi phương thức in thông tin
emp.printInfo();