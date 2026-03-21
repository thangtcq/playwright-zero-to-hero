## Bài 6: Hello World

Xin chào các bạn, chào mừng đến với phần **JavaScript fundamentals**.

Trong bài học này, chúng ta sẽ tạo một ứng dụng JavaScript đơn giản (ứng dụng chạy trên **Node.js**) với chương trình kinh điển **Hello World**.

Đây là “truyền thống” của thế giới lập trình: khi bắt đầu học một ngôn ngữ mới, bài đầu thường sẽ là Hello World.

## Chuẩn bị thư mục dự án

Hãy tạo một thư mục mới trên máy tính của bạn. Ví dụ, đặt tên là:

- `JS fundamentals`

Nếu bạn đang dùng Windows thì các bước cũng tương tự như nhau.

Đến lúc này, bạn cần chắc chắn rằng môi trường phát triển của bạn đã được cấu hình:
- **Node.js** đã được cài (theo hướng dẫn trước)
- **VS Code** đã được cài

## Mở dự án trong VS Code

1. Mở **Visual Studio Code**
2. Chọn **Open Folder** (Mở thư mục)
3. Trỏ tới thư mục `JS fundamentals` vừa tạo

Trong VS Code, mở **Terminal** mới.

## Khởi tạo project Node.js

Trong terminal, chạy:

```bash
npm init
```

`npm` sẽ hỏi bạn một số thông tin mặc định để tạo file cấu hình `package.json`.

`package.json` là file cấu hình chính của ứng dụng Node.js. Trong cặp ngoặc `{ ... }`, bạn có thể dùng giá trị mặc định hoặc tự nhập.

Ở bài này, bạn cứ dùng mặc định bằng cách nhấn `Enter` liên tục cho đến khi nó hỏi “mọi thứ có đúng không?” và chọn xác nhận.

Sau khi xong, bạn sẽ thấy `package.json` được tạo ra.

Thông thường trong `package.json` bạn sẽ thấy hai mục:
- `dependencies`
- `devDependencies`

Hai mục này dùng để liệt kê các thư viện bên thứ ba phục vụ chạy dự án.

Trong bài học này chúng ta chưa cần dùng đến, nên bạn có thể đóng file `package.json` lại.

## Tạo file JavaScript đầu tiên

Tạo một thư mục để lưu code JavaScript, ví dụ đặt tên:

- `lessons`

Trong thư mục `lessons`, tạo file mới:

- `lesson1.js`

Sau đó viết code Hello World như sau:

```javascript
console.log("Hello World");
```

## Chạy chương trình

Để chạy file, chuyển tới thư mục `lessons` rồi chạy bằng `node`.

Ví dụ:

```bash
cd lessons
node lesson1.js
```

Nếu mọi thứ đúng, terminal sẽ in ra đúng nội dung:

- `Hello World`

Vậy là chương trình đầu tiên của bạn đã chạy thành công.

Trong các bài tiếp theo, chúng ta sẽ tiếp tục tạo thêm nhiều ví dụ JavaScript khác.

Hẹn gặp lại bạn ở bài học tiếp theo.

