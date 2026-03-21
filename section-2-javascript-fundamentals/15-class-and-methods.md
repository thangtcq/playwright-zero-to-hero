## Bài 15: Class and Methods

Xin chào các bạn, chào mừng quay lại mô-đun **JavaScript fundamentals**.

Trong bài học này, chúng ta sẽ nói về **class** và **method** trong JavaScript.

## Class và method là gì?

**Class** và **method** là một dạng **trừu tượng hóa (abstraction)** trong JavaScript — tương tự **function** (gom code tái sử dụng), nhưng **tổ chức** theo kiểu “khuôn mẫu + hành vi” gắn với khuôn đó.

---

## 1) Định nghĩa class

- Dùng từ khóa `class`.
- **Tên class** thường viết **PascalCase** (chữ cái đầu mỗi từ viết hoa), ví dụ `CustomerDetails`.

```js
// print-helper.js (ví dụ)
export class CustomerDetails {
  printFirstName(firstName) {
    console.log(firstName);
  }
}
```

Trong thân class bạn khai báo **method**: tên method (thường **camelCase**), `()`, rồi `{ }`.

```js
  printLastName(lastName) {
    console.log(lastName);
  }
```

---

## 2) Dùng class ở file khác: `import` + `new`

1. **Export** class (như trên: `export class CustomerDetails`).
2. Ở file khác (ví dụ `lesson9.js`), **import** class:

```js
import { CustomerDetails } from "./helpers/print-helper.js";

const customerDetails = new CustomerDetails();
customerDetails.printFirstName("Steve");
customerDetails.printLastName("Smith");
```

- `new CustomerDetails()` tạo **một instance** (một “đối tượng cụ thể”) từ class.
- Biến instance có thể đặt tên bất kỳ (không bắt buộc trùng tên class); ví dụ `const cd = new CustomerDetails()` cũng được.
- Gọi method: `instance.tenMethod(...)`.

Lưu ý: đường dẫn import phải đúng (kể cả phần mở rộng `.js` nếu môi trường của bạn yêu cầu). Dự án Node với ES modules cần `"type": "module"` trong `package.json` (đã nói ở bài function).

---

## 3) Cách tổ chức khác: export sẵn **một instance**

Thay vì export class rồi mỗi nơi phải `new`, bạn có thể **tạo instance một lần** trong file helper và **export instance**:

```js
// print-helper.js
class CustomerDetails {
  printFirstName(firstName) {
    console.log(firstName);
  }
  printLastName(lastName) {
    console.log(lastName);
  }
}

export const customerDetails = new CustomerDetails();
```

File gọi:

```js
import { customerDetails } from "./helpers/print-helper.js";

customerDetails.printFirstName("Steve");
```

- Code phía ngoài **gọn hơn**: không cần `new` ở mỗi file.
- Phần “cách tạo object” được **ẩn** trong helper.

Hai cách (**export class** vs **export instance**) đều hợp lệ; chọn tùy bạn muốn mỗi nơi tự tạo instance hay dùng chung một instance.

---

## 4) JSDoc — mô tả method trong VS Code

Trên method có thể thêm comment dạng JSDoc để VS Code hiển thị gợi ý khi hover:

```js
/**
 * In họ (last name) ra console.
 * @param {string} lastName - Chuỗi họ cần in
 */
printLastName(lastName) {
  console.log(lastName);
}
```

Khi gọi method ở file khác, hover vào tên method sẽ thấy mô tả và kiểu tham số — tiện cho người đọc code.

---

## Tóm tắt

| Nội dung | Ghi nhớ |
|----------|---------|
| Class | `class TenClass { }` — tên class thường PascalCase |
| Method | `tenMethod() { }` trong thân class — thường camelCase |
| Instance | `new TenClass()` — đối tượng để gọi method |
| Export / import | Export class hoặc export instance; import rồi gọi method qua object |
| JSDoc | `/** ... */` + `@param` — tài liệu ngay trong code, VS Code hiển thị khi hover |

Cảm ơn các bạn và hẹn gặp lại ở bài học tiếp theo.
