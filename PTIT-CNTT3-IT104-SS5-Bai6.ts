class Book {
    private title: string;
    private author: string;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    // Phương thức trả về thông tin sách (vì thuộc tính là private)
    public getInfo(): string {
        return `"${this.title}" - ${this.author}`;
    }
}

class Library {
    private books: Book[] = [];

    // Thêm sách vào thư viện
    public addBook(book: Book): void {
        this.books.push(book);
    }

    // Xem danh sách sách trong thư viện
    public showBooks(): void {
        console.log("Danh sách sách trong thư viện:");
        for (const book of this.books) {
            console.log(book.getInfo());
        }
    }
}

// --- Khởi tạo sách ---
const book1 = new Book("Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
const book2 = new Book("Lão Hạc", "Nam Cao");
const book3 = new Book("Nhật Ký Trong Tù", "Hồ Chí Minh");
const book4 = new Book("Tắt Đèn", "Ngô Tất Tố");
const book5 = new Book("Đất Rừng Phương Nam", "Đoàn Giỏi");

// --- Khởi tạo thư viện ---
const library = new Library();

// Thêm sách vào thư viện
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);

// Xem danh sách sách
library.showBooks();