## Bài 18: Test Execution with CLI

Xin chào các bạn, chào mừng quay lại khóa học **Playwright From Zero to Hero**.

Trong bài học này, bạn sẽ học cách **chạy test Playwright bằng dòng lệnh (CLI)**.

Ở bài trước, bạn đã cài framework và có sẵn ví dụ với **hai test**. Giờ ta chạy chúng.

## Chạy toàn bộ test (mặc định)

Trong terminal, tại thư mục dự án:

```bash
npx playwright test
```

Playwright sẽ **tự chạy** các test trong project.

### Vì sao log báo “6 tests passed” trong khi chỉ có 2 test?

Mặc định, Playwright chạy test trên **nhiều trình duyệt** được khai báo trong `playwright.config` (mục **`projects`**: thường có **Chromium**, **Firefox**, **WebKit**).

Hai test × ba trình duyệt ≈ **sáu lần thực thi** được báo cáo (tùy cấu hình, có thể hiển thị tương đương “6 tests passed” trong kịch bản video).

## Xem báo cáo HTML

```bash
npx playwright show-report
```

Trình duyệt mở **báo cáo HTML**: bạn thấy từng test chạy trên từng project/browser, có **before hook**, các **bước** (steps), **after hook** (teardown), v.v.

---

## Chỉ chạy một project (một loại trình duyệt)

```bash
npx playwright test --project=chromium
```

`chromium` tương ứng Chrome/Chromium. Khi đó chỉ còn **hai** test (một project), nếu bạn có đúng hai test trong file ví dụ.

---

## Chạy có giao diện trình duyệt (headed)

Mặc định thường chạy **headless** (không hiện cửa sổ). Để **thấy** trình duyệt:

```bash
npx playwright test --headed
```

Có thể kết hợp với `--project` nếu cần.

---

## Chạy một file spec cụ thể

Trong thư mục `tests/` có thể có nhiều file. Chỉ chạy một file:

```bash
npx playwright test example.spec.ts --project=chromium
```

(Thay `example.spec.ts` bằng đúng tên file của bạn.)

---

## Chạy theo tên test (grep)

Để chỉ chạy test có tên khớp chuỗi (ví dụ test có title **"has title"**):

```bash
npx playwright test -g "has title"
```

Có thể kết hợp với `--project`, `--headed`, v.v.

---

## Khi test fail

Ví dụ cố ý **sai** kỳ vọng trong `expect` (ví dụ đổi title thành `"Playwright 1"` trong khi thực tế là `"Playwright"`).

Báo cáo trong HTML report sẽ cho thấy **expected** vs **actual**, và thường chỉ rõ **dòng code** gây lỗi.

Sửa lại kỳ vọng cho đúng rồi chạy lại.

---

## `test.skip` — bỏ qua một test

Trong file spec, gắn:

```ts
test.skip('has title', async ({ page }) => { ... });
```

Khi chạy, test đó được **bỏ qua**; trong report có thể lọc **skipped** / **passed**.

---

## `test.only` — chỉ chạy một test (khi debug)

```ts
test.only('has title', async ({ page }) => { ... });
```

Khi chạy file (hoặc suite), **chỉ** test đánh dấu `only` được thực thi; các test khác trong file bị **bỏ qua** (hữu ích khi đang sửa một test cụ thể).

**Lưu ý:** nhớ **gỡ** `test.only` trước khi commit lên CI, tránh chạy nhầm thiếu test.

---

## Tóm tắt lệnh thường dùng

| Mục đích | Lệnh gợi ý |
|----------|------------|
| Chạy tất cả | `npx playwright test` |
| Chọn browser | `npx playwright test --project=chromium` |
| Có cửa sổ browser | `npx playwright test --headed` |
| Một file | `npx playwright test path/to/file.spec.ts` |
| Lọc theo tên | `npx playwright test -g "has title"` |
| Xem report | `npx playwright show-report` |

Các lệnh này rất hữu ích trên **CI** hoặc khi cần chạy test **nhanh, headless** trên máy. Cách làm việc **thoải mái hơn với UI mode** sẽ trong **bài tiếp theo**.

Hẹn gặp lại ở bài học tiếp theo.
