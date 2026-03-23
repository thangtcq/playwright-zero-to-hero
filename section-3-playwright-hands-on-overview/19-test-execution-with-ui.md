## Bài 19: Test Execution with UI (Extension & UI Mode)

Xin chào các bạn, chào mừng quay lại khóa học **Playwright From Zero to Hero**.

Trong bài học này, bạn sẽ học cách **chạy test** bằng **Playwright extension** trong Visual Studio Code và bằng **UI mode**.

---

## 1) Playwright extension trong VS Code

Nếu bạn đã cài **extension Playwright** (mục Testing), bấm icon **Testing** để mở **Test Explorer**.

- Dưới thư mục `tests/`, bạn thấy các file **`.spec.ts`** và danh sách **từng test** bên trong.
- Có thể **chạy test** trực tiếp từ Test Explorer (nút run).

### Cấu hình nhanh trong Test Explorer

- **Headed / headless:** có thể bật tùy chọn tương đương “chạy **có** hiện trình duyệt” — tiện khi cần **nhìn** browser.
- **Chọn browser:** qua menu (ví dụ **Select Default Profile**) — có thể chỉ **Chromium**, hoặc chọn thêm **Firefox**, **WebKit** tùy nhu cầu.

### Khác biệt so với chạy bằng CLI

Khi chạy từ extension **ở chế độ headed**, **cửa sổ trình duyệt thường vẫn mở** sau khi test xong và **dừng đúng trạng thái cuối** của kịch bản. Điều này rất tiện nếu bạn muốn **tiếp tục thao tác thủ công** trên app sau một bước test nhất định.

Khi tắt “show browser”, test chạy **headless** — không hiện cửa sổ, giống cảm giác chạy nhanh trên CLI.

### Thông tin trên từng bước

Extension có thể hiển thị **thời gian (milliseconds)** cho từng step và **dấu tick** (pass/fail).

### Chạy từ file spec

Ngoài Test Explorer, bạn có thể bấm icon **chạy** ngay cạnh test trong **file `.spec.ts`** — test sẽ chạy theo **cấu hình** đang chọn trong Test Explorer.

---

## 2) UI mode — `npx playwright test --ui`

Chạy lệnh:

```bash
npx playwright test --ui
```

Mở **Playwright UI runner** — giao diện tập trung để xem test đang làm gì.

### Các phần chính

- **Bên trái:** danh sách test / file — có thể chạy cả file hoặc từng test. *(Nếu chỉ một test chạy trong khi bạn kỳ vọng cả file, kiểm tra xem trong spec có còn `test.only` chưa gỡ — xem bài CLI.)*
- **Giữa / timeline:** ghi lại **các bước** (navigate, click, assert…). Có thể thấy **điểm click** trên ảnh chụp màn hình.
- Với mỗi hành động, thường có thể xem **trạng thái** trước / sau (before / after) để hiểu page thay đổi thế nào — rất hữu ích khi **debug**.
- **Phần source:** đoạn code tương ứng được **highlight** theo bước đang xem.

### Hạn chế cần nhớ

Trong UI mode, khung hiển thị trang web về bản chất là **ảnh chụp / snapshot** theo từng bước, **không** phải một tab browser “sống” để bạn tự do gõ URL hay click lung tung như Chrome thường.

Vì vậy nhiều khi người ta **kết hợp**:

- **UI mode** — debug, xem bước, assert, timeline.
- **Extension (headed)** — mở **browser thật**, giữ màn hình sau test để **khám phá thủ công** tiếp.

### Watch — tự chạy lại khi sửa file

Trong UI mode có chế độ **watch** (icon “theo dõi”): khi bạn **sửa file test**, Playwright có thể **tự chạy lại**. Nếu bạn cố ý làm test **fail**, UI hiển thị rõ **dòng lỗi**, thông báo (ví dụ timeout), log thực thi — rất tiện để sửa script.

### Gợi ý cách làm việc

Nhiều người để **cửa sổ UI mode** trên một màn hình, **editor code** trên màn hình kia — vừa viết test vừa thấy cập nhật gần như **thời gian thực**.

Trong khóa này, phần lớn thời gian sẽ dùng **UI mode**, đôi khi chạy bằng **extension** để tận dụng **cả hai** cách.

---

Hẹn gặp lại ở bài học tiếp theo.
