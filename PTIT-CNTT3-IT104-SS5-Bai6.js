var Book = /** @class */ (function () {
    function Book(title, author) {
        this.title = title;
        this.author = author;
    }
    // Phương thức trả về thông tin sách (vì thuộc tính là private)
    Book.prototype.getInfo = function () {
        return "\"".concat(this.title, "\" - ").concat(this.author);
    };
    return Book;
}());
var Library = /** @class */ (function () {
    function Library() {
        this.books = [];
    }
    // Thêm sách vào thư viện
    Library.prototype.addBook = function (book) {
        this.books.push(book);
    };
    // Xem danh sách sách trong thư viện
    Library.prototype.showBooks = function () {
        console.log("Danh sách sách trong thư viện:");
        for (var _i = 0, _a = this.books; _i < _a.length; _i++) {
            var book = _a[_i];
            console.log(book.getInfo());
        }
    };
    return Library;
}());
// --- Khởi tạo sách ---
var book1 = new Book("Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
var book2 = new Book("Lão Hạc", "Nam Cao");
var book3 = new Book("Nhật Ký Trong Tù", "Hồ Chí Minh");
var book4 = new Book("Tắt Đèn", "Ngô Tất Tố");
var book5 = new Book("Đất Rừng Phương Nam", "Đoàn Giỏi");
// --- Khởi tạo thư viện ---
var library = new Library();
// Thêm sách vào thư viện
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
// Xem danh sách sách
library.showBooks();