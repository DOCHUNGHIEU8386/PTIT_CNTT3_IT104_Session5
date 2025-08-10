class Rectangle {
    private width: number;  // Chiều rộng
    private height: number; // Chiều dài

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    // Getter và Setter cho width
    public getWidth(): number {
        return this.width;
    }

    public setWidth(width: number): void {
        if (width > 0) {
            this.width = width;
        } else {
            console.log("Chiều rộng phải lớn hơn 0!");
        }
    }

    // Getter và Setter cho height
    public getHeight(): number {
        return this.height;
    }

    public setHeight(height: number): void {
        if (height > 0) {
            this.height = height;
        } else {
            console.log("Chiều dài phải lớn hơn 0!");
        }
    }

    // Tính diện tích
    public getArea(): number {
        return this.width * this.height;
    }

    // Tính chu vi
    public getPerimeter(): number {
        return 2 * (this.width + this.height);
    }
}

// --- Sử dụng ---
const rect = new Rectangle(5, 10);

console.log(`Chiều rộng: ${rect.getWidth()}`);
console.log(`Chiều dài: ${rect.getHeight()}`);
console.log(`Chu vi: ${rect.getPerimeter()}`);
console.log(`Diện tích: ${rect.getArea()}`);

// Cập nhật lại kích thước
rect.setWidth(8);
rect.setHeight(12);

console.log("\nSau khi cập nhật:");
console.log(`Chiều rộng: ${rect.getWidth()}`);
console.log(`Chiều dài: ${rect.getHeight()}`);
console.log(`Chu vi: ${rect.getPerimeter()}`);
console.log(`Diện tích: ${rect.getArea()}`);