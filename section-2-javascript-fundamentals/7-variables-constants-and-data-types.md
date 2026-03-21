## Bài 7: Variables, Constants and Data Types

Trong bài học này, chúng ta sẽ nói về **biến (variables)** trong JavaScript, cách khai báo và cách sử dụng chúng. Sau đó, chúng ta sẽ chuyển qua **hằng số (constants)** và cuối cùng là **các kiểu dữ liệu cơ bản**.

## 1) Khai báo biến trong JavaScript

Trước hết, hãy tạo 2 biến. Ví dụ:

```js
// Khởi tạo biến
var firstName = "John";
let lastName = "Smith";
```

### Quy tắc khai báo biến

Trong JavaScript, bạn có thể thấy người ta dùng các từ khóa như `var` hoặc `let`:

- Cách khai báo nhìn chung là: cung cấp từ khóa (`var` hoặc `let`), rồi đến tên biến.
- Trong phạm vi bài học này, sự khác nhau chi tiết giữa `var` và `let` không quá quan trọng, bạn có thể dùng `var` hoặc `let` để bắt đầu.

## 2) Biến dùng để làm gì?

Biến là cơ chế dùng để **lưu trữ thông tin** trong suốt quá trình chương trình chạy.

- Giá trị được lưu trong biến chỉ tồn tại trong **runtime**.
- Khi chương trình kết thúc thì giá trị đó cũng không còn nữa.

### Ví dụ hình dung (giống túi mua hàng)

Bạn có thể nghĩ biến giống như một **túi mua hàng / xe đẩy** khi đi siêu thị:

- Lúc đến cửa hàng, bạn cho trái cây/rau củ vào túi.
- Bạn mang túi đó tới quầy thanh toán.
- Sau đó lấy đồ ra và thanh toán.
- Tiếp theo bạn có thể đưa túi đó cho người khác sử dụng cho một mục đích mới trong cửa hàng.

Trong lập trình cũng vậy: biến giúp bạn “mang” dữ liệu trong quá trình thực thi.

## 3) In giá trị biến ra console

Bạn có thể in ra giá trị hiện tại trong biến bằng `console.log()`:

```js
var firstName = "John";
let lastName = "Smith";

console.log(firstName);
```

Khi chạy:

- Nếu bạn in `firstName` thì bạn sẽ thấy `John`.
- Nếu bạn đổi sang in `lastName` thì bạn sẽ thấy `Smith`.

## 4) Gán biến và sử dụng lại

Bạn cũng có thể khai báo trước rồi dùng sau.

Ví dụ: khai báo `age`, sau đó gán giá trị và in ra:

```js
let age = 5;

console.log(age);
```

## 5) Ghi đè (override) giá trị trong cùng một biến

Giả sử bạn đã dùng biến để lưu giá trị `5`, nhưng bạn muốn đổi sang giá trị khác `6`:

```js
let age = 5;
console.log(age); // 5

age = 6; // ghi đè giá trị
console.log(age); // 6
```

Đó là lý do nó được gọi là **variable**: giá trị bên trong biến có thể thay đổi và bạn có thể dùng lại cùng một tên biến để lưu thông tin mới.

## 6) Hằng số (constants) với `const`

Hằng số được tạo bằng từ khóa `const`:

```js
const occupation = "engineer";
console.log(occupation);
```

Nhìn bề ngoài, cách chạy có vẻ giống biến (vẫn in ra được).

### Khác biệt quan trọng

Khác biệt nằm ở chỗ: bạn **không thể gán lại** một giá trị mới cho hằng số.

Ví dụ (sai):

```js
const occupation = "engineer";
occupation = "driver"; // lỗi: Assignment to constant variable
```

Khi một giá trị đã được gán cho `const` thì trong suốt quá trình chạy chương trình, giá trị đó sẽ giữ nguyên.

### Lưu ý khi tạo `const`

Bạn cũng không thể tạo `const` mà **không gán giá trị ngay từ đầu**.

Ví dụ (sai):

```js
const occupation; // lỗi: const declarations must be initialized
```

## 7) Các kiểu dữ liệu cơ bản trong JavaScript

JavaScript có 5 kiểu dữ liệu nguyên thủy (primitive) cơ bản:

1. `string`
2. `number`
3. `boolean`
4. `null`
5. `undefined`

### 7.1) String

`string` là kiểu dữ liệu cho **văn bản**. Nếu giá trị nằm trong dấu ngoặc kép `"` (hoặc dấu nháy đơn `'`) thì đó là chuỗi.

```js
let name = "John";
```

### 7.2) Number

`number` là kiểu dữ liệu dạng số:

```js
let age = 25;
```

Nếu bạn đặt `25` trong dấu ngoặc (ví dụ `"25"`) thì nó sẽ trở thành `string`, và máy sẽ coi đó là văn bản chứ không phải số để tính toán.

### 7.3) Boolean

`boolean` chỉ có 2 giá trị: `true` hoặc `false`.

```js
let isMarried = false;
```

Kiểu boolean thường được dùng trong **logic** và các điều kiện (`if`…) sau này.

### 7.4) Null

`null` nghĩa là “**không có giá trị**”.

```js
let yearsOfMarriage = null;
```

Bạn có thể dùng `null` để biểu thị rằng hiện tại biến này **không có dữ liệu** (ví dụ thông tin chưa tồn tại / không áp dụng).

### 7.5) Undefined

`undefined` thường xuất hiện khi bạn tham chiếu đến một biến mà chưa được gán giá trị.

```js
let value;
console.log(value); // undefined
```

## 8) Tóm tắt nhanh bài học

- **Variables**: dùng để lưu thông tin trong runtime, và giá trị có thể **đổi**.
- Từ khóa khai báo biến: `var` và `let`.
- **Constants** (`const`): giá trị không thể thay đổi sau khi đã gán.
- JavaScript có 5 kiểu dữ liệu cơ bản: `string`, `number`, `boolean`, `null`, `undefined`.

Cảm ơn các bạn và hẹn gặp lại ở bài học tiếp theo.

