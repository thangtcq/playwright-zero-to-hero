## Bài 14: Functions

Xin chào các bạn, chào mừng quay lại mô-đun **JavaScript fundamentals**.

Trong bài học này, chúng ta sẽ nói về **hàm (functions)** trong JavaScript.

## Vì sao cần function?

**Function** giúp **tổ chức code** thành các phần **tái sử dụng**. Khi cùng một thao tác cần làm nhiều lần, bạn không phải copy-paste; chỉ cần **gọi lại** hàm đã gom logic đó.

---

## 1) Function declaration (hàm khai báo tên)

Bắt đầu bằng từ khóa `function`, tên hàm, cặp `()`, rồi thân hàm `{ }`.

```js
function helloOne() {
  console.log("Hello one");
}

helloOne();
helloOne(); // gọi lại — in hai lần mà không copy code
```

---

## 2) Anonymous function (hàm ẩn danh)

Hàm **không có tên** trực tiếp; thường **gán** vào biến để gọi sau.

```js
const helloTwo = function () {
  console.log("Hello two");
};

helloTwo();
```

### Khác biệt quan trọng (hoisting)

- **Function declaration** (`function helloOne() { ... }`) thường có thể **gọi trước, khai báo sau** trong cùng file (cơ chế “nâng” khai báo).
- **Anonymous function** gán vào biến: phải **gán xong** rồi mới gọi được; gọi trước khi biến được gán sẽ lỗi (ví dụ biến còn `undefined`).

---

## 3) Arrow function (cú pháp ES6)

Cũng là dạng hàm thường gán vào biến; viết gọn bằng `=>`.

```js
const helloThree = () => {
  console.log("Hello three");
};

helloThree();
```

---

## 4) Tham số (parameters) và đối số (arguments)

- **Parameter:** tên trong khai báo hàm (ví dụ `name`).
- **Argument:** giá trị bạn **truyền vào** khi gọi hàm (ví dụ `"John"`).

```js
function printName(name) {
  console.log(name);
}

printName("John");
printName("Mike");
```

Nhiều tham số thì phân tách bằng dấu phẩy:

```js
function printName(name, lastName) {
  console.log(name + " " + lastName);
}

printName("Mike", "Smith");
```

---

## 5) `return` — trả kết quả ra ngoài

Hàm có thể **tính toán** rồi **trả về** giá trị bằng `return`.

```js
function multiplyByTwo(number) {
  const result = number * 2;
  return result;
}

const myResult = multiplyByTwo(5);
console.log(myResult); // 10

console.log(multiplyByTwo(20)); // 40
```

---

## 6) Tách hàm sang file khác — `export` / `import` (ES modules)

Bạn có thể để hàm trong một file (ví dụ `helpers/print-helper.js`) và **dùng lại** ở file khác.

**File helper** — cần **export** hàm:

```js
// helpers/print-helper.js
export function printH(h) {
  console.log(h);
}
```

**File gọi** — **import**:

```js
import { printH } from "./helpers/print-helper.js";

printH(5);
```

### Bật ES modules trong dự án Node

Nếu chạy bằng Node và gặp lỗi kiểu *"Cannot use import statement outside a module"*, trong `package.json` thêm:

```json
"type": "module"
```

Sau đó Node coi file `.js` là **module** và cho phép `import`/`export`.

### Import toàn bộ vào một namespace

```js
import * as helper from "./helpers/print-helper.js";

helper.printH(10);
```

---

## Tóm tắt

| Nội dung | Ghi nhớ |
|----------|---------|
| Function declaration | `function tenHam() { }` — có thể gọi linh hoạt theo quy tắc hoisting |
| Anonymous / arrow | Gán vào biến; gọi sau khi đã gán |
| Parameter / argument | Tên trong `()` vs giá trị truyền vào khi gọi |
| `return` | Trả kết quả để gán biến hoặc dùng tiếp |
| Module | `export` trong file định nghĩa, `import` ở file khác; Node cần `"type": "module"` nếu dùng `import` |

Cảm ơn các bạn và hẹn gặp lại ở bài học tiếp theo.
