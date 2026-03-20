## Bài 4: Clone Test Application

Trong bài học này, bạn sẽ tải xuống và chạy ứng dụng thử nghiệm mà chúng ta dùng trong suốt khóa học.

## 1) Tìm repository demo trên GitHub

1. Mở trình duyệt và truy cập `github.com`
2. Dùng ô tìm kiếm, nhập từ khóa để tìm ứng dụng mẫu (ví dụ: `pw-practice-app`)
3. Chọn repository đầu tiên trong kết quả tìm kiếm (demo app) và mở vào trang repo
4. Bấm vào nút **Code** và sao chép URL (HTTPS hoặc SSH tùy bạn)

## 2) Tạo thư mục và clone dự án

1. Chọn một thư mục để lưu dự án demo (ví dụ: tạo thư mục `demo` trên Desktop)
2. Mở một terminal mới ngay trong thư mục đó
3. Chạy lệnh clone:

```bash
git clone <PASTE_REPOSITORY_URL>
```

4. Kiểm tra thư mục vừa clone xong (bạn sẽ thấy thư mục ứng dụng thực hành nằm bên trong)

## 3) Mở dự án bằng VS Code

1. Mở `Visual Studio Code`
2. Chọn **Open Folder** (Mở thư mục) và trỏ tới thư mục dự án vừa clone

## 4) Cài dependencies

Trong VS Code, mở thêm một terminal (terminal trong dự án) và chạy:

```bash
npm install --force
```

Quá trình cài có thể hiển thị cảnh báo/các xung đột phụ thuộc. Trong hầu hết các trường hợp, cứ tiếp tục và đợi cài đặt hoàn tất. Khi chạy xong, hãy đảm bảo bạn không gặp lỗi fatal.

## 5) Chạy ứng dụng

Chạy:

```bash
npm start
```

Ứng dụng sẽ được build và chạy trên local server. Thông thường bạn sẽ mở được ứng dụng tại:

- `http://localhost:4200`

## 6) Chạy lại khi bạn dừng server

Khi bạn nhấn `Ctrl + C` trong terminal đang chạy `npm start`, server sẽ dừng và ứng dụng sẽ không còn truy cập được.

Muốn chạy lại, bạn quay lại terminal đó và chạy `npm start` lần nữa.

## 7) Giữ terminal chạy song song

Khi làm bài với Playwright:

- Giữ terminal đang chạy `npm start` **mở và đang chạy**
- Mở terminal thứ hai để chạy các lệnh test khác nhau

Vậy là bạn đã clone và chạy xong ứng dụng demo, sẵn sàng chuyển sang bài học tiếp theo.

