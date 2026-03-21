## Bài 16: TypeScript vs JavaScript

Xin chào các bạn, chào mừng quay lại mô-đun **JavaScript fundamentals**.

Trong bài học này, mình sẽ so sánh **TypeScript** và **JavaScript** — điểm khác biệt chính khi bạn viết code.

## File `.ts` thay vì `.js`

Để viết TypeScript, bạn tạo file có đuôi **`.ts`** (ví dụ `lesson10.ts` thay vì `lesson10.js`).

Trong VS Code, icon **TS** cho biết đây là file TypeScript.

---

## Nhìn sơ thì giống JavaScript…

Ví dụ khai báo biến:

```ts
let customerFirstName = "John";
let customerLastName = "Smith";
let customerAge = 25;
```

Cú pháp gần giống JavaScript. Nhưng khi **hover** chuột lên biến trong VS Code, TypeScript thường hiển thị kiểu đã **suy luận** (inferred), ví dụ: `customerFirstName: string`.

### TypeScript chặn gán sai kiểu

Nếu bạn cố gán số cho biến đang được coi là chuỗi:

```ts
customerFirstName = 100; // lỗi: number không gán được cho string
```

TypeScript báo lỗi kiểu **number is not assignable to type string** (hoặc tương đương) — nó **ngăn** bạn gán giá trị **khác kiểu** vào biến đã được xác định kiểu.

### JavaScript không kiểm tra kiểu tĩnh

Trong JavaScript, bạn có thể gán lại kiểu khác mà **không** có cảnh báo từ ngôn ngữ:

```js
let age = "6"; // string
age = 25;      // number — JS vẫn chấp nhận
```

JavaScript **không** chặn việc đổi kiểu dữ liệu gán cho biến theo cách TypeScript làm.

---

## Ghi kiểu rõ ràng (explicit typing)

Bạn có thể **khai báo kiểu** ngay từ đầu:

```ts
let firstName: string;
let lastName: string;
let customerAge: number;
```

Nếu gán sai, ví dụ gán chuỗi `"25"` cho biến kiểu `number`:

```ts
customerAge = "25"; // lỗi: string không gán được cho number
```

---

## Custom type (kiểu tự định nghĩa)

TypeScript cho phép định nghĩa **kiểu riêng** bằng `type` (hoặc `interface`):

```ts
type Customer = {
  firstName: string;
  lastName: string;
  active: boolean;
};
```

Biến gắn với kiểu này chỉ chấp nhận **object khớp đúng cấu trúc**:

```ts
let firstCustomer: Customer;

firstCustomer = 100; // lỗi: number không phải Customer

firstCustomer = {
  firstName: "Mary",
  lastName: "Jones",
  active: true,
}; // hợp lệ
```

- Thiếu thuộc tính (ví dụ thiếu `active`) → TypeScript báo lỗi.
- Thêm thuộc tính không có trong type (ví dụ `occupation`) → báo lỗi.
- Sai kiểu (ví dụ `active: "true"` thay vì `boolean`) → báo lỗi.

---

## Tóm tắt: khác biệt chính

| | JavaScript | TypeScript |
|---|------------|------------|
| Kiểu | Động, không kiểm tra kiểu khi viết code | **Strict typing** — kiểm tra khi biên dịch / trong editor |
| Sai kiểu | Thường chỉ lộ khi **chạy** (runtime), dễ crash khó đoán | Nhiều lỗi bị bắt **trước khi chạy**, giúp giảm lỗi và bảo vệ tính nhất quán dữ liệu |
| Cú pháp kiểu | Không bắt buộc | `biến: string`, `biến: number`, `type Customer = { ... }`, v.v. |

TypeScript về bản chất là **JavaScript + hệ thống kiểu**; code TS được biên dịch (hoặc kiểm tra) xuống JavaScript để chạy trên engine như Node hoặc trình duyệt.

---

Cảm ơn các bạn và hẹn gặp lại ở bài học tiếp theo.
