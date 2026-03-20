## Bài 3: Configuration of Development Environment

Trong bài học này, bạn sẽ cấu hình môi trường phát triển để có thể chạy **Playwright** trên máy tính của mình.

Để làm được điều đó, bạn cần 3 thành phần chính:

- `Node.js`
- `Visual Studio Code (VS Code)`
- `Git`

Ngoài ra, để thao tác và chạy test thuận tiện hơn trong VS Code, bạn sẽ cài thêm **extension Playwright**.

---

## 1) Cài đặt Node.js

`Node.js` là một môi trường để chạy **JavaScript bên ngoài trình duyệt**. Vì Playwright chạy dựa trên hệ sinh thái JavaScript/TypeScript nên bạn cần cài Node.js để chạy được chương trình.

### Cách cài đặt

Bạn có 2 lựa chọn phổ biến:

1. Dùng công cụ quản lý phiên bản đa nền tảng (ví dụ như `NVM`)  
2. Dùng bộ cài đặt sẵn của `Node.js` theo đúng hệ điều hành (Khuyến nghị cho đa số người dùng)

Trong bài này, bạn nên dùng cách (2) để cài nhanh và ít rủi ro hơn.

### Lưu ý phiên bản

- Hãy **luôn cài phiên bản LTS**.
- Tránh cài phiên bản `Current` dù có thể mới hơn, vì có thể gặp vấn đề về tương thích.

### Kiểm tra sau khi cài

Mở `Terminal` (hoặc `PowerShell`) và chạy:

```bash
node -v
npm -v
```

Nếu bạn thấy số phiên bản in ra thì nghĩa là Node.js đã cài thành công.

---

## 2) Cài đặt Visual Studio Code

Bạn cần tải và cài **Visual Studio Code** (VS Code) - đây là trình soạn thảo mã riêng biệt, không phải “Visual Studio” theo nghĩa IDE nặng.

### Lưu ý chọn đúng bản cài

Chọn đúng bản theo:

- Hệ điều hành: `Windows / macOS / Linux`
- Kiến trúc chip:
- Windows: thường là `x64` (phần lớn máy phổ biến)
- Arm64 nếu máy của bạn dùng chip tương ứng

Sau khi tải xong, cứ chạy trình cài đặt và chọn mặc định là được.

---

## 3) Cài đặt Git

`Git` giúp bạn:

- Clone/fetch code từ remote repository
- Quản lý thay đổi trong quá trình làm dự án

### Kiểm tra xem đã cài chưa

Mở terminal và chạy:

```bash
git -v
```

Nếu thấy số phiên bản (ví dụ `2.x.x`) là bạn đã có Git rồi và có thể bỏ qua bước cài đặt.

### Cách cài đặt Git (Windows)

1. Vào trang `git-scm.com`
2. Tải bản cài cho `Windows`
3. Chọn kiến trúc `x64` hoặc `Arm64` đúng với máy
4. Cài như bình thường theo mặc định

Sau khi cài, kiểm tra lại:

```bash
git -v
```

---

## 4) Cài extension Playwright cho VS Code

Để quản lý test thuận tiện trong VS Code, hãy cài extension:

1. Mở VS Code
2. Vào `Extensions`
3. Tìm kiếm `Playwright`
4. Cài extension Playwright cho VS Code

Sau khi cài xong, bạn sẽ thấy tính năng chạy/sắp xếp test xuất hiện trong VS Code (tùy theo extension).

---

## Kết thúc

Sau khi bạn cài xong:

- `Node.js (LTS)`
- `VS Code`
- `Git`
- `Playwright extension` (trong VS Code)

thì bạn đã sẵn sàng cho **bài học tiếp theo**: cấu hình dự án và chạy Playwright thực tế.

