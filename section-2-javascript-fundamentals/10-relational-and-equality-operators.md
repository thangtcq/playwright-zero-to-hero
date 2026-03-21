## Bài 10: Relational and Equality Operators

Xin chào các bạn, chào mừng quay lại mô-đun **JavaScript fundamentals**.

Trong bài học này, chúng ta sẽ nói về **toán tử quan hệ (relational operators)** và **toán tử so sánh bằng (equality operators)**. Toán tử quan hệ còn được gọi là **toán tử so sánh (comparison operators)**.

## 1) Toán tử quan hệ / so sánh

Các toán tử phổ biến:

| Ký hiệu | Ý nghĩa (tiếng Anh) | Gợi ý đọc |
|---------|---------------------|-----------|
| `>` | greater than | lớn hơn |
| `<` | less than | nhỏ hơn |
| `>=` | greater than or equal | lớn hơn hoặc bằng |
| `<=` | less than or equal | nhỏ hơn hoặc bằng |

Toán tử so sánh **hai vế**: vế trái và vế phải.

Ví dụ:

```js
let result = 10 > 5;
console.log(result); // true
```

```js
let result = 4 > 5;
console.log(result); // false — vì 4 không lớn hơn 5
```

```js
let result = 4 < 5;
console.log(result); // true
```

### Kết quả luôn là boolean

Kết quả của biểu thức dùng toán tử quan hệ **luôn là** `true` hoặc `false` — tức kiểu **boolean**.

### Trường hợp bằng nhau: dùng `>=` hoặc `<=`

`5 < 5` và `5 > 5` đều là `false` vì năm không nhỏ hơn cũng không lớn hơn chính nó.

Khi cần “bằng hoặc lớn hơn / nhỏ hơn”, dùng `>=` hoặc `<=`:

```js
5 >= 5; // true — không lớn hơn 5 nhưng bằng 5
6 >= 5; // true — sáu lớn hơn năm
4 >= 5; // false

4 <= 5; // true
5 <= 5; // true
6 <= 5; // false
```

Các toán tử so sánh này thường dùng để **điều khiển luồng** chương trình: tùy dữ liệu mà chạy nhánh code này hay nhánh khác. Cách “quản lý” luồng đó (điều kiện, nhánh…) sẽ được nói kỹ ở các bài sau.

---

## 2) Toán tử so sánh bằng: `==` và `===`

Tạo biến:

```js
let x = 1;
```

So sánh hai cách:

```js
console.log(x == 1);   // có thể là true
console.log(x === "1"); // thường là false
```

### `==` — so sánh “lỏng” (loose equality)

Chủ yếu so sánh **giá trị**, JavaScript có thể **chuyển kiểu** (type coercion) để hai vế “khớp” được — không yêu cầu kiểu dữ liệu giống hệt.

### `===` — so sánh “chặt” (strict equality)

So sánh cả **giá trị** và **kiểu dữ liệu**. Hai vế phải cùng kiểu và cùng giá trị mới là `true`.

Ví dụ: `1` (number) và `"1"` (string) — với `===` là **khác** vì kiểu khác nhau.

```js
let x = 1;
console.log(x === 1);   // true — cùng số 1
console.log(x === "1"); // false — number không phải string

// Nếu đổi thành cùng kiểu:
console.log(x === 1); // true
```

**Tóm lại:**

- `==` : so sánh lỏng, chỉ cần “giá trị” có thể coi là bằng sau khi chuyển kiểu (cần hết sức cẩn thận).
- `===` : so sánh chặt, **giá trị và kiểu** (khuyến nghị dùng trong nhiều trường hợp để tránh lỗi khó đoán).

Kết quả của `==` và `===` cũng là **boolean** (`true` / `false`).

---

## 3) Tóm tắt bài học

| Nhóm | Nội dung |
|------|----------|
| Quan hệ / so sánh | `>`, `<`, `>=`, `<=` |
| Kết quả | Luôn là `boolean` |
| Bằng | `==` so sánh lỏng (chủ yếu giá trị, có ép kiểu); `===` so sánh chặt (giá trị + kiểu) |

Cảm ơn các bạn và hẹn gặp lại ở bài học tiếp theo.
