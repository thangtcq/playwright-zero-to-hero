## Bài 21: Tests Structure

Xin chào các bạn, chào mừng quay lại khóa học **Playwright From Zero to Hero**.

Trong bài học này, chúng ta nói **cấu trúc test Playwright** chi tiết hơn và tiếp tục làm việc trên **dự án practice app** — bắt đầu viết test đầu tiên.

## Cài Playwright vào dự án đã có

Trong thư mục ứng dụng thực hành, chạy:

```bash
npm init playwright@latest
```

Nếu npm báo xung đột phiên bản, có thể cần thêm (tùy môi trường):

```bash
npm init playwright@latest -- --force
```

Sau khi xong, bạn sẽ thấy `playwright.config.ts`, `package.json` có thêm dependency `@playwright/test`, thư mục `tests/`, v.v.

---

## Dọn dẹp thư mục test (tùy chọn)

- Có thể **xóa** thư mục `tests-examples/` nếu không cần ví dụ mẫu.
- Có thể **xóa** file `example.spec.ts` mặc định.

Trong `tests/`, tạo file mới ví dụ: **`first-test.spec.ts`**.

---

## Cấu trúc tối thiểu của một test

### Import `test`

```ts
import { test } from "@playwright/test";
```

### Gọi `test()` với tên và hàm thực thi

```ts
test("first test", async () => {
  // nội dung test
});
```

- Tham số thứ nhất: **tên test** (mô tả ngắn).
- Tham số thứ hai: **hàm** thực thi — thường dùng **arrow function** `async () => { }`.

Trong cùng một file `.spec.ts` bạn có thể gọi `test(...)` **nhiều lần** với tên khác nhau.

---

## Gom nhóm test: `test.describe` (test suite)

Để nhóm các test trong một file thành một **suite** có mô tả chung:

```ts
test.describe("Test suite 1", () => {
  test("test A", async () => { /* ... */ });
  test("test B", async () => { /* ... */ });
});
```

Bạn có thể có **nhiều** `test.describe` trong một file. Ngữ cảnh / tiền điều kiện cho từng suite có thể tách biệt (sẽ đi sâu hơn với hooks ở bài sau).

---

## Fixture `page` — tương tác với trình duyệt

Để điều khiển **một tab trang** trong browser, bạn truyền **`page`** vào callback của test:

```ts
test("first test", async ({ page }) => {
  await page.goto("http://localhost:4200");
});
```

- **`page`** là một **fixture** của Playwright: đại diện cho “một trang” để gọi các API như `goto`, `click`, `getByText`, v.v.

### `goto` và `await` — Promise & `async`

Nhiều API của Playwright (kể cả `page.goto`) trả về **Promise**. Nếu bạn **không** `await`, JavaScript có thể **không chờ** thao tác hoàn tất → dễ gặp lỗi kiểu **race condition** (ví dụ “browser closed” khi test kết thúc quá sớm).

Trong **JavaScript**, `await` chỉ dùng được trong hàm **`async`**. Vì vậy callback của test nên là:

```ts
async ({ page }) => { await page.goto(...); }
```

**Quy tắc nhớ:** với các lệnh Playwright **trả về Promise**, hãy dùng **`await`** trước lệnh đó. Một số API **không** trả về Promise thì không cần `await` — nếu thiếu `await` mà test không chạy đúng, đây là một trong những lỗi **rất thường gặp** khi mới bắt đầu.

---

## Chạy app practice trước khi test

Ứng dụng mẫu thường chạy tại `http://localhost:4200`. Cần **`npm start`** (hoặc lệnh tương đương của dự án) **ở một terminal** để server còn sống khi test.

---

## Ví dụ thêm vài bước (chuẩn bị bài sau)

Sau `goto`, có thể điều hướng bằng **text** (ví dụ menu **Forms** → **Form Layouts**):

```ts
await page.getByText("Forms").click();
await page.getByText("Form Layouts").click();
```

Luồng: mở trang → click Forms → click Form Layouts → mở đúng màn hình có input để thực hành sau.

---

## Tóm tắt

| Nội dung | Ghi nhớ |
|----------|---------|
| File test | Thường `*.spec.ts`, import `test` từ `@playwright/test` |
| `test.describe` | Gom nhóm test (suite) trong cùng file |
| Fixture `page` | `async ({ page }) => { ... }` |
| `await` + `async` | Bắt buộc với các lệnh trả về Promise (ví dụ `goto`, `click`) để tránh race condition |

Cảm ơn các bạn và hẹn gặp lại ở bài học tiếp theo.
