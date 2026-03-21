## Bài 11: Logical Operators

Xin chào các bạn, chào mừng quay lại mô-đun **JavaScript fundamentals**.

Trong bài học này, chúng ta sẽ nói về **toán tử logic (logical operators)**.

## 1) Logical AND (`&&`)

Toán tử **AND** viết bằng **hai dấu và** `&&`.

Nó **kết hợp hai hay nhiều biểu thức logic** với nhau. Ý nghĩa: **tất cả** các phần phải là `true` thì cả biểu thức mới là `true`.

```js
console.log(true && true); // true
```

Nếu **một** phần là `false`:

```js
console.log(true && false); // false
```

Chỉ cần một vế `false` thì cả biểu thức `&&` là `false`.

---

## 2) Logical OR (`||`)

Toán tử **OR** viết bằng **hai dấu gạch đứng** `||` (double pipe).

Ý nghĩa ngược lại: **chỉ cần một** phần là `true` thì cả biểu thức là `true`.

```js
console.log(true || false); // true
```

Chỉ khi **cả hai** đều `false` thì kết quả mới là `false`:

```js
console.log(false || false); // false
```

---

## 3) Ví dụ thực tế: đủ điều kiện cấp bằng lái (AND)

Giả sử form kiểm tra: người dùng **đủ điều kiện** nhận bằng lái nếu:

- Tuổi **lớn hơn 18**, **và**
- Là **công dân Mỹ** (US citizen).

Hai điều kiện phải **cùng đúng** → dùng `&&`:

```js
let isOlderThan18 = true;
let isUsCitizen = true;

let eligibleForDriverLicense = isOlderThan18 && isUsCitizen;
console.log(eligibleForDriverLicense); // true
```

Nếu người dùng **16 tuổi** (không đủ 18):

```js
isOlderThan18 = false;
eligibleForDriverLicense = isOlderThan18 && isUsCitizen;
// Dù vẫn là công dân Mỹ, nhưng thiếu một điều kiện → false
```

---

## 4) Ví dụ: quy tắc “hoặc” (OR)

Nếu quy định đổi thành: **cấp bằng cho công dân Mỹ** **hoặc** **cho người từ 18 tuổi trở lên** (chỉ cần một trong hai).

Khi đó dùng `||`:

```js
let eligible = isOlderThan18 || isUsCitizen;
```

- Cả hai `false` → không đủ điều kiện.
- Chỉ cần một trong hai `true` → đủ điều kiện.

---

## 5) Logical NOT (`!`)

Toán tử **NOT** là dấu **chấm than** `!` — đảo ngược giá trị boolean.

```js
console.log(!true); // false
```

Ví dụ: `6 === 10` là `false`. Câu hỏi ngược lại “6 **không** bằng 10?”:

```js
console.log(6 !== 10); // true — dùng !== để so sánh “khác”
console.log(!(6 === 10)); // true — tương đương phủ định biểu thức
```

Khi cần viết logic **theo hướng phủ định**, `!` giúp đảo kết quả biểu thức.

---

## 6) Tóm tắt

| Toán tử | Ký hiệu | Ý nghĩa ngắn gọn |
|---------|---------|------------------|
| AND | `&&` | Tất cả phải `true` thì mới `true` |
| OR | hai dấu pipe (toán tử OR) | Chỉ cần một `true` là `true` |
| NOT | `!` | Đảo `true` ↔ `false` |

Cảm ơn các bạn và hẹn gặp lại ở bài học tiếp theo.
