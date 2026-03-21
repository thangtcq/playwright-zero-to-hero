## Bài 12: Conditional Statements

Xin chào các bạn, chào mừng quay lại mô-đun **JavaScript fundamentals**.

Trong bài học này, chúng ta sẽ nói về **câu lệnh điều kiện (conditional statements)**.

## Conditional statement là gì, vì sao cần?

**Câu lệnh điều kiện** (hay **logic điều kiện**) dùng khi bạn cần **chia nhánh luồng chương trình** tùy theo một điều kiện đã định nghĩa — chạy đoạn code này hay đoạn code khác.

## Cú pháp cơ bản

```text
if (điều kiện) {
  // chạy khi điều kiện là true
} else {
  // chạy khi điều kiện là false
}
```

- Bắt đầu bằng `if`, trong **ngoặc tròn** là **biểu thức điều kiện** (thường cho ra `true` hoặc `false`).
- Nếu điều kiện **đúng** (`true`), khối lệnh trong `{ }` sau `if` được thực thi.
- Nếu **sai** (`false`), khối đó bị bỏ qua; nếu có `else`, khối sau `else` được chạy.

Bạn có thể thêm nhiều nhánh bằng **`else if`**:

```text
if (điều kiện 1) {
  // ...
} else if (điều kiện 2) {
  // ...
} else {
  // khi không nhánh nào phía trên thỏa
}
```

## Ví dụ: chào theo giờ trong ngày

Yêu cầu:

- Giờ từ **6 đến trước 12** → in `Good morning`
- Giờ từ **12 đến trước 18** → in `Good afternoon`
- Các trường hợp còn lại → in `Good evening`

```js
let hour = 5; // ví dụ: 5 giờ sáng

if (hour >= 6 && hour < 12) {
  console.log("Good morning");
} else if (hour >= 12 && hour < 18) {
  console.log("Good afternoon");
} else {
  console.log("Good evening");
}
```

- `hour = 5`: không thỏa `6 <= hour < 12` cũng không thỏa buổi chiều → rơi vào `else` → **Good evening**.
- `hour = 6`: thỏa `hour >= 6 && hour < 12` → **Good morning**.
- `hour = 17`: thỏa nhánh thứ hai → **Good afternoon**.

## Ví dụ: đủ điều kiện bằng lái (ôn lại toán tử logic)

Cùng logic bài trước: đủ tuổi **và** là công dân Mỹ thì mới đủ điều kiện.

```js
let isOlderThan18 = true;
let isUsCitizen = true;

if (isOlderThan18 && isUsCitizen) {
  console.log("Customer is eligible for driver's license");
} else {
  console.log("Customer is not eligible for driver's license");
}
```

Chỉ cần một biến là `false` → cả biểu thức `&&` là `false` → nhánh `else`.

---

## Tóm tắt

| Khái niệm | Ý nghĩa |
|-----------|---------|
| `if ( ... )` | Điều kiện trong ngoặc cần là boolean; `true` thì chạy khối `if` |
| `else if` | Kiểm tra thêm nhánh khi nhánh `if` trước không đúng |
| `else` | Khi không nhánh nào phía trên thỏa |
| Khối lệnh | Thường dùng `{ }` để nhóm nhiều dòng |

Điều kiện giúp bạn **điều khiển luồng thực thi** và kết hợp tốt với **toán tử so sánh** và **toán tử logic** đã học.

Cảm ơn các bạn và hẹn gặp lại ở bài học tiếp theo.
