## Bài 20: Trace View and Debug

Xin chào các bạn, chào mừng quay lại khóa học **Playwright From Zero to Hero**.

Trong bài học này, chúng ta nói về cách **phân tích kết quả chạy test** và **debug** khi bạn chưa hiểu code đang làm gì hoặc cần hiểu rõ luồng ứng dụng.

Ở bài trước, **UI mode** đã cho bạn xem từng bước test khá trực quan. Bài này bổ sung thêm vài cách phân tích và gỡ lỗi.

---

## 1) Trace — ghi lại luồng thực thi (đặc biệt hữu ích khi chạy bằng CLI / CI)

Khi chạy test từ **dòng lệnh**, bạn có thể bật **trace** để sau đó mở và xem lại giống timeline trong UI runner.

Ví dụ chỉ chạy project **Chromium** và bật trace:

```bash
npx playwright test --project=chromium --trace on
```

Sau khi chạy xong, mở báo cáo:

```bash
npx playwright show-report
```

Trong report sẽ có mục **Traces**. Mở trace: bạn thấy **các bước** đã thực hiện; click từng bước có thể xem **trạng thái trước / sau** hành động — rất hữu ích khi test **fail** trên máy khác hoặc trên **CI** (không có màn hình trực tiếp).

### Cấu hình trace trong `playwright.config`

Mặc định thường có kiểu **`on-first-retry`**: lần chạy đầu fail → **retry** → lần retry mới **tự tạo trace** và gắn vào report.

Nếu muốn **luôn** ghi trace cho mọi lần chạy (kể cả pass), có thể đổi cấu hình (ví dụ `trace: 'on'`) — tiện khi đang điều tra, nhưng có thể **nặng** hơn và tốn dung lượng hơn.

---

## 2) Playwright Inspector — `--debug`

Chạy với chế độ debug của Playwright:

```bash
npx playwright test --debug
```

(Có thể thêm `--project=chromium` hoặc chỉ định file test nếu cần.)

Playwright mở khoảng **hai phần**:

1. **Playwright Inspector** — điều khiển chạy từng bước.  
2. **Cửa sổ trình duyệt** — hiển thị app theo từng bước.

Trong Inspector:

- Có thể **chạy hết** một lượt (nút run) hoặc **Step over** — thực thi **từng bước**.
- Console / log trong inspector cho thấy chi tiết locator, chờ element visible, scroll, click, navigation, v.v.

Cách **step-by-step** giúp bạn thấy **trực tiếp** trên browser script đang làm gì và thiếu gì khi test không ổn.

---

## 3) Debug trong VS Code — breakpoint + nút Debug test (Playwright extension)

Trong **file test**, đặt **breakpoint** (chấm đỏ) ở dòng muốn **dừng**.

Trong **Test Explorer**, với test tương ứng chọn **Debug test** (biểu tượng debug, không chỉ Run).

VS Code:

- Dừng tại dòng breakpoint, highlight dòng hiện tại.  
- Có thanh điều khiển: **Continue**, **Step Over**, **Stop**, **Restart**, v.v.  
- **Hover** chuột lên biến để xem **giá trị** tại thời điểm đó — rất hữu ích khi logic và dữ liệu phức tạp.

Trình duyệt vẫn mở ở chế độ debug tương ứng (tùy phiên bản extension / cấu hình).

---

## Tóm tắt ba hướng

| Cách | Khi nào hay dùng |
|------|-------------------|
| **Trace** (`--trace on` + report) | Phân tích sau khi chạy, đặc biệt **CLI / CI**, xem lại từng bước khi fail |
| **Inspector** (`--debug`) | Điều khiển **step-by-step**, xem log chi tiết locator / action |
| **VS Code breakpoint + Debug test** | Gắn với code, xem **biến** từng dòng, quen thuộc nếu bạn debug như dev thông thường |

Hẹn gặp lại ở bài học tiếp theo.
