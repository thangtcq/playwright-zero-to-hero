## Bài 22: Hooks and Flow Control

Xin chào các bạn, chào mừng quay lại khóa học **Playwright From Zero to Hero**.

Trong bài học này, chúng ta nói về **hooks** và **điều khiển luồng** thực thi test.

## Vấn đề: trùng lặp code

Giả sử bạn có nhiều test đều cần **mở app** và **điều hướng** giống nhau (ví dụ `goto` localhost, click **Forms**, rồi mới đến trang khác như **Date picker**).

Nếu copy cùng vài dòng vào **mỗi test**, code bị **lặp**. Hooks giúp gom phần chung vào **một chỗ**.

---

## `test.beforeEach` — chạy trước **mỗi** test

```ts
import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("http://localhost:4200");
  await page.getByText("Forms").click();
});

test("navigate to date picker page", async ({ page }) => {
  await page.getByText("Datepicker").click();
  // ...
});
```

Phần trong `beforeEach` chạy **trước mỗi** `test(...)` trong **cùng phạm vi** (file hoặc trong `describe` — xem bên dưới).

---

## Các hook khác trong Playwright

| Hook | Ý nghĩa ngắn gọn |
|------|------------------|
| **`test.beforeEach`** | Chạy **trước mỗi** test |
| **`test.afterEach`** | Chạy **sau mỗi** test |
| **`test.beforeAll`** | Chạy **một lần** trước **tất cả** test trong phạm vi (thường ít dùng; ví dụ seed DB) |
| **`test.afterAll`** | Chạy **một lần** sau **tất cả** test trong phạm vi |

### Lưu ý thực hành

- **`afterEach` / `afterAll`** dễ làm test **không ổn định (flaky)** nếu dọn dữ liệu / trạng thái không đều. Nhiều khi nên **chuyển** logic “reset / chuẩn bị trạng thái” sang **`beforeEach`** (hoặc bước đầu test) để **ổn định** và **dễ đoán** hơn.
- **`beforeAll`**: thỉnh thoảng dùng cho tiền điều kiện **chung cả suite** (ví dụ thao tác DB một lần) — cân nhắc kỹ vì thứ tự và tác dụng phụ.

---

## `test.describe` — suite và phạm vi hook

Bạn có thể nhóm test bằng **`test.describe`**, mỗi nhóm có **`beforeEach`** riêng:

```ts
test.beforeEach(async ({ page }) => {
  await page.goto("http://localhost:4200"); // mọi test trong file
});

test.describe("Suite 1 — Charts", () => {
  test.beforeEach(async ({ page }) => {
    await page.getByText("Charts").click(); // chỉ test trong suite này
  });

  test("chart test A", async ({ page }) => { /* ... */ });
  test("chart test B", async ({ page }) => { /* ... */ });
});

test.describe("Suite 2 — Forms", () => {
  test.beforeEach(async ({ page }) => {
    await page.getByText("Forms").click();
  });

  test("forms test A", async ({ page }) => { /* ... */ });
});
```

- **`beforeEach` ở ngoài cùng** (file): chạy trước **mọi** test.
- **`beforeEach` bên trong `describe`**: chỉ chạy trước các test **trong suite đó**, và vẫn chạy **sau** hook cấp ngoài (thứ tự: ngoài → trong → test).

---

## `describe` với `.skip` / `.only`

Giống `test.skip` / `test.only`, bạn có thể áp cho cả suite:

- **`test.describe.skip`** — bỏ qua cả khối describe (kèm hook bên trong).
- **`test.describe.only`** — chỉ chạy suite đó (khi debug).

---

## Tóm tắt

- Bốn hook: **`beforeEach`**, **`afterEach`**, **`beforeAll`**, **`afterAll`**.
- **`beforeEach`** gom bước lặp (mở app, đăng nhập, v.v.); phạm vi có thể là **cả file** hoặc **từng `describe`**.
- Cẩn trọng với **`after*`** — ưu tiên cách làm **ổn định** (thường là chuẩn bị lại trạng thái ở **`beforeEach`**).
- Dùng **`describe.skip` / `describe.only`** để bỏ qua hoặc chỉ chạy một nhóm test.

Hẹn gặp lại ở bài học tiếp theo.
