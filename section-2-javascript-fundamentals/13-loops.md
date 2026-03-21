## Bài 13: Loops

Xin chào các bạn, chào mừng quay lại mô-đun **JavaScript fundamentals**.

Trong bài học này, chúng ta sẽ nói về **vòng lặp (loops)**.

## Vòng lặp là gì, vì sao cần?

**Vòng lặp** dùng khi bạn cần **lặp lại cùng một thao tác nhiều lần**.

Ví dụ: in `"Hello World"` **5 lần** ra console.

Một cách là **copy** dòng `console.log("Hello World")` 5 lần — chạy được, nhưng **không tối ưu**. Vòng lặp giúp gom logic lặp lại thành một khối ngắn gọn.

Trong JavaScript có nhiều kiểu vòng lặp; bài này tập trung các dạng **thường dùng nhất** (và sẽ gặp lại sau này).

---

## 1) Vòng lặp `for` (cổ điển)

Cú pháp cơ bản:

```js
for (câu lệnh 1; câu lệnh 2; câu lệnh 3) {
  // thân vòng lặp
}
```

- **Câu lệnh 1 — khởi tạo:** bắt đầu vòng lặp với biến đếm (ví dụ `let i = 0`).
- **Câu lệnh 2 — điều kiện lặp:** vòng lặp chạy **khi** điều kiện còn đúng; khi sai thì **dừng**.
- **Câu lệnh 3 — bước nhảy sau mỗi lần lặp:** thường là tăng biến đếm (ví dụ `i++` tương đương `i = i + 1`).

### In "Hello World" 5 lần

```js
for (let i = 0; i < 5; i++) {
  console.log("Hello World");
}
```

Chỉ vài dòng thay vì copy 5 lần.

### In kèm chỉ số để “debug” / quan sát

```js
for (let i = 0; i < 5; i++) {
  console.log("Hello World" + i);
}
```

Bạn sẽ thấy `Hello World0` … `Hello World4`. **Không** có `Hello World5` vì khi `i === 5` thì điều kiện `i < 5` không còn đúng, vòng lặp kết thúc.

---

## 2) Duyệt mảng: `for...of`

Có mảng xe (ôn bài trước):

```js
let cars = ["Volvo", "Toyota", "Tesla"];
```

Để **lần lượt** lấy từng phần tử:

```js
for (let car of cars) {
  console.log(car);
}
```

- `car` là biến **iterator** (tên đặt gì cũng được, ví dụ `c`) — mỗi vòng nó giữ **một giá trị** trong mảng theo thứ tự: Volvo → Toyota → Tesla.

### Dừng sớm với `break`

Ví dụ chỉ cần tìm đến `"Toyota"` rồi **thoát** vòng lặp:

```js
for (let car of cars) {
  console.log(car);
  if (car === "Toyota") {
    break;
  }
}
```

Khi gặp `Toyota` và `break`, vòng lặp dừng — phần sau (ví dụ Tesla) có thể không được xử lý tùy cách bạn đặt `if`/`break`.

---

## 3) Duyệt mảng: `forEach` (cú pháp gọn, ES6+)

Cách viết gọn với **arrow function**:

```js
cars.forEach((car) => {
  console.log(car);
});
```

- Gọi **phương thức** `forEach` trên mảng; tham số là hàm nhận từng phần tử (`car`).
- Ý nghĩa tương tự: in lần lượt Volvo, Toyota, Tesla — chỉ khác **cú pháp**.

---

## Tóm tắt

| Cách | Khi nào dùng gợi ý |
|------|---------------------|
| `for (init; điều kiện; bước)` | Lặp theo **số lần** hoặc biến đếm rõ ràng |
| `for...of` | Duyệt từng phần tử của **iterable** (ví dụ mảng), dễ đọc |
| `array.forEach(...)` | Duyệt mảng kiểu **callback**, cú pháp gọn |

Cảm ơn các bạn và hẹn gặp lại ở bài học tiếp theo.
