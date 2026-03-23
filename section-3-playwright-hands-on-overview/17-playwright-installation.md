## Bài 17: Playwright Installation

Xin chào các bạn, chào mừng quay lại khóa học **Playwright From Zero to Hero**.

Trong bài học này, bạn sẽ cài đặt **Playwright** cho một dự án test **từ đầu**.

## Hai hướng cài đặt (tổng quan)

Bạn có thể:

1. Tạo **thư mục mới** và cài Playwright như một **dự án độc lập**, hoặc  
2. **Cài Playwright vào một thư mục / dự án đã có sẵn**.

Trong **bài này**, ta chỉ làm theo hướng **(1)**: cài Playwright trong một folder mới (ví dụ trong cùng một Git repo, tạo folder kiểu `demo-test`).

## Các bước cài đặt

1. Tạo một **thư mục mới** (ví dụ `demo-test`) và mở thư mục đó bằng **Visual Studio Code**.
2. Mở **Terminal** trong VS Code (thư mục lúc này có thể đang trống).
3. Chạy lệnh khởi tạo Playwright:

```bash
npm init playwright@latest
```

- `@latest` nghĩa là bạn muốn cài **phiên bản mới nhất** của Playwright.

4. **Playwright Configurator** (trình hỏi cấu hình) sẽ hỏi một số lựa chọn, ví dụ:
   - **Ngôn ngữ:** **TypeScript** hoặc **JavaScript** — khác biệt không lớn; tài liệu Playwright mặc định thường dùng **TypeScript**, nên có thể chọn **TypeScript**.
   - **Thư mục đặt test:** giữ mặc định (thường là `tests`) nếu bạn chưa có lý do đổi.
   - **GitHub Actions workflow:** có thể chọn **No / false** lúc đầu nếu chưa cần CI.
   - **Cài trình duyệt cho Playwright:** chọn **Yes** để tải Chromium, Firefox, WebKit (WebKit tương ứng Safari trên engine của Playwright), v.v.

Sau khi xong, terminal sẽ tải browser và hoàn tất cài đặt.

## Cấu trúc thư mục sau khi cài (tổng quan)

### `node_modules/`

- Được tạo **tự động** bởi npm; chứa toàn bộ **thư viện** (dependencies) của dự án Node.js.
- Bên trong có thư mục **`playwright`** — đó là nơi framework Playwright nằm trong project.
- Bạn có thể **xóa** `node_modules` bất cứ lúc nào, rồi chạy lại `npm install` để tạo lại.

### `tests/`

- Thư mục chứa **file test** mà Playwright tạo sẵn cho bạn.
- Thường có file ví dụ kiểu `example.spec.ts`.
- Quy ước đặt tên file test thường dùng hậu tố **`.spec.ts`** (hoặc `.spec.js`) — **`spec`** không mang nghĩa chức năng đặc biệt, chỉ là **quy ước đặt tên** để nhìn vào biết đây là file test.

### `tests-examples/` (hoặc tên tương tự)

- Thư mục **ví dụ thêm**; không phải lúc nào cũng là phần chính khi bạn chạy test runner — chủ yếu để tham khảo thêm khả năng của Playwright.

### `.gitignore`

- Tự động thêm các thư mục/file không nên commit (ví dụ kết quả test, báo cáo Playwright, v.v.).

### `package.json`

- Mô tả **dự án npm**: scripts, `devDependencies` (ví dụ `@playwright/test`), và các package mở rộng sau này.
- Mục **`scripts`** là nơi bạn sẽ gắn các lệnh npm để chạy test, v.v.

### `package-lock.json`

- “Khóa” phiên bản dependency để cài đặt nhất quán; có thể xóa và chạy `npm install` để tạo lại. Giúp giảm xung đột phiên bản giữa các máy / môi trường.

### `playwright.config.ts`

- File **cấu hình chính** của Playwright trong project.
- Ban đầu có nhiều dòng mẫu và comment; bạn có thể giữ mặc định rồi tinh chỉnh dần. Các bài sau sẽ đi sâu hơn về cấu hình.

## Kết thúc bài

Sau các bước trên, **khung dự án Playwright** đã sẵn sàng. Từ bài tiếp theo, bạn sẽ bắt đầu **chạy test**, tương tác với test runner, **debug**, v.v.

Hẹn gặp lại ở bài học tiếp theo.
