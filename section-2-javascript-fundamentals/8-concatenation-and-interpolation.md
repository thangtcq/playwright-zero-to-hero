## Bài 8: Concatenation and Interpolation

Xin chào các bạn, chào mừng quay lại mô-đun **JavaScript fundamentals**.

Trong bài học này, chúng ta sẽ nói về hai khái niệm: **nối chuỗi (concatenation)** và **nội suy chuỗi (interpolation)**.

## Bối cảnh ví dụ

Giả sử bạn đang làm trang web, có giỏ hàng, và muốn in một thông báo kiểu:

> The price for your cup is $50.

Hai phần **cup** và **50** sẽ thay đổi: có lúc bạn mua bàn (table) chứ không phải cốc (cup), và giá cũng khác. Phần còn lại của câu bạn muốn giữ nguyên.

Vậy ta cần thay **cup** và **50** bằng **biến**, còn phần chữ cố định giữ nguyên.

## Chuẩn bị biến

Tạo hai biến cho sản phẩm và giá:

```js
let price = 50;
let itemName = "cup";
```

`itemName` là chuỗi nên đặt trong dấu ngoặc kép `"`.

In thử một chuỗi cố định để kiểm tra:

```js
let messageToPrint = "The price for your cup is $50.";
console.log(messageToPrint);
```

## Cách 1: Concatenation (nối chuỗi bằng `+`)

Ý tưởng: **chia nhỏ** chuỗi thành nhiều đoạn và **nối** lại bằng dấu `+`.

Ví dụ thay `cup` bằng biến `itemName`:

```js
let price = 50;
let itemName = "cup";

let messageToPrint =
  "The price for your " + itemName + " is $" + price + ".";
console.log(messageToPrint);
```

- Bạn ghép nhiều chuỗi và biến bằng `+`.
- Cần chú ý **khoảng trắng** trong chuỗi (ví dụ sau `"your "` để không dính chữ).

Khi đổi sản phẩm và giá:

```js
itemName = "table";
price = 80;
messageToPrint =
  "The price for your " + itemName + " is $" + price + ".";
console.log(messageToPrint);
// The price for your table is $80.
```

**Tóm lại:** Concatenation là cách rất phổ biến ở nhiều ngôn ngữ: lấy vài chuỗi, dùng `+` để ghép với biến, kết quả là một chuỗi mới (có thể gán vào biến khác để dùng sau).

## Cách 2: Interpolation (template literal với backtick)

Cách thứ hai dùng **một chuỗi duy nhất** với dấu **backtick** `` ` `` (phím thường nằm bên trái phím số `1`, dưới phím `Esc`).

Trong chuỗi đó, phần cần thay bằng biến viết theo cú pháp:

`${tênBiến}`

(tức là dấu `$` rồi cặp ngoặc nhọn `{ }` bọc tên biến).

```js
let price = 80;
let itemName = "table";

let messageToPrint = `The price for your ${itemName} is $${price}.`;
console.log(messageToPrint);
```

- Không dùng `+` để ghép từng đoạn như concatenation.
- Biến được **chèn trực tiếp** vào trong chuỗi.

Hai cách cho ra **cùng ý nghĩa**; khác nhau chủ yếu ở **cú pháp** và sở thích của bạn.

## So sánh ngắn gọn

| | Concatenation | Interpolation |
|---|----------------|---------------|
| Cú pháp | Nhiều chuỗi + biến nối bằng `+` | Một chuỗi `` `...` ``, chỗ cần thay dùng `${...}` |
| Đặc điểm | Phổ biến ở nhiều ngôn ngữ | Rất điển hình trong JavaScript (template literals) |

Cả hai đều hữu ích khi bạn cần **ghép nhiều giá trị thành một chuỗi** để dùng lại trong code. Trong khóa học sau này chúng ta sẽ dùng hai cách này nhiều lần; bạn chọn cách nào cũng được, chủ yếu là quen tay.

---

Cảm ơn các bạn và hẹn gặp lại ở bài học tiếp theo.
