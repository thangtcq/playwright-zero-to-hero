## Bài 9: Objects and Arrays

Xin chào các bạn, chào mừng quay lại mô-đun **JavaScript fundamentals**.

Trong bài học này, chúng ta sẽ nói về **object (đối tượng)** và **array (mảng)**.

## Object là gì?

**Object** là một thực thể có thể **lưu nhiều giá trị cùng lúc**.

Nhớ lại bài về biến: biến không nhất thiết chỉ chứa một giá trị đơn lẻ — để chứa nhiều giá trị, ta dùng cấu trúc gọi là **object**.

### Định nghĩa object

Object được viết bằng **cặp ngoặc nhọn** `{ }`. Bên trong là các cặp **key – value** (khóa – giá trị).

Ví dụ biến `customer` lưu họ và tên:

```js
let customer = {
  firstName: "John",
  lastName: "Smith",
};
```

- `firstName` và `lastName` là **key** (thuộc tính).
- `"John"` và `"Smith"` là **value** tương ứng.
- Các cặp key-value phân tách bằng dấu `,`.

### Truy cập dữ liệu trong object

**Cách 1 – Dot notation (dấu chấm):**

```js
console.log(customer);           // in cả object
console.log(customer.firstName); // John
console.log(customer.lastName);  // Smith
```

Trong VS Code, khi gõ `customer.` sau dấu chấm, editor thường gợi ý các thuộc tính có sẵn (`firstName`, `lastName`).

**Cách 2 – Bracket notation (ngoặc vuông):**

```js
console.log(customer["lastName"]); // Smith
```

Trong ngoặc vuông bạn đưa **tên key dạng chuỗi** (có thể dùng nháy đơn hoặc nháy kép).

### Thay đổi giá trị trong object

```js
// Dot notation
customer.firstName = "Mike";

// Bracket notation
customer["lastName"] = "Silver";
```

Cả hai cách đều dùng được.

### In ra bằng interpolation (template literal)

```js
console.log(`${customer.firstName} ${customer.lastName}`);
// Mike Silver
```

---

## Array là gì?

**Array** là một kiểu dữ liệu khác: lưu **danh sách** các phần tử theo **thứ tự**.

Ví dụ danh sách xe:

```js
let cars = ["Volvo", "Toyota", "Tesla"];
```

- Khác object: object gắn **tên** cho từng giá trị (first name, last name…).
- Array chỉ là **đơn hàng** các phần tử: phần tử thứ nhất, thứ hai, thứ ba…

### Index (chỉ số)

Mảng có **index** bắt đầu từ **0**:

- Index `0` → `"Volvo"`
- Index `1` → `"Toyota"`
- Index `2` → `"Tesla"`

### Đọc phần tử trong mảng

```js
console.log(cars[0]); // Volvo
console.log(cars[1]); // Toyota
```

### Ghi đè phần tử trong mảng

```js
cars[1] = "BMW";
console.log(cars[1]); // BMW (thay Toyota)
```

---

## Object chứa array (lồng nhau)

Object có thể có **property** là một mảng. Ví dụ khách hàng có nhiều xe:

```js
let customer = {
  firstName: "John",
  lastName: "Smith",
  cars: ["Volvo", "Toyota", "Tesla"],
};
```

Lấy “chiếc xe đầu tiên” của khách:

```js
console.log(customer.cars[0]); // Volvo
```

---

## Tóm tắt nhanh

| | Object | Array |
|---|--------|--------|
| Cú pháp | `{ key: value, ... }` | `[ phần tử1, phần tử2, ... ]` |
| Dữ liệu | Cặp **key – value** (có tên thuộc tính) | **Danh sách** có thứ tự |
| Truy cập | `obj.key` hoặc `obj["key"]` | `arr[index]` (index từ 0) |

- Array có thể là **giá trị** của một key trong object.
- Để đọc/sửa dữ liệu trong object, bạn có thể dùng **dot notation** hoặc **bracket notation**.

---

Cảm ơn các bạn và hẹn gặp lại ở bài học tiếp theo.
