# Coding Exercise 1 — JavaScript Practice Exercise

**Car rental recommendation (family size & distance)**

This exercise summarizes the basics from **Section 2: JavaScript Fundamentals**. You will use **logical operators**, **conditional statements**, and **functions**.

---

## Đề bài

Bạn cần tạo một **hàm JavaScript** để **gợi ý loại xe** mà một gia đình nên chọn khi **đặt chỗ thuê xe** (car rental), dựa trên **hai biến**:

1. **Quy mô gia đình** — số người trong gia đình (family size).
2. **Quãng đường dự kiến lái** — tính bằng **dặm (miles)**.

Đây là bài tập **tổng hợp** kiến thức cơ bản đã học trong mô-đun **JavaScript fundamentals**: biến, **câu lệnh điều kiện** (`if` / `else if` / `else`), **toán tử logic** (`&&`, …) và **hàm có `return`**.

### Yêu cầu

1. Tạo **hai biến** tên **`familySize`** và **`plannedDistanceToDrive`**, gán giá trị ban đầu, ví dụ:
   - `familySize` → `2`
   - `plannedDistanceToDrive` → `100`

2. Tạo hàm tên **`recommendedCar`**, nhận **`familySize`** và **`plannedDistanceToDrive`** làm **tham số** (và khi gọi hàm thì **truyền** hai biến đó vào dưới dạng **đối số**).

3. Trong thân hàm, viết **luồng điều kiện** đúng theo bảng sau (có thể dùng `if` / `else if` và toán tử logic khi cần):

   | Điều kiện | Giá trị hàm phải `return` |
   |-----------|---------------------------|
   | `familySize` **≤ 4** **và** quãng đường **&lt; 200** dặm | `"Tesla"` |
   | `familySize` **≤ 4** **và** quãng đường **≥ 200** dặm | `"Toyota Camry"` |
   | `familySize` **> 4** | `"Minivan"` |

   *(Nếu `familySize` lớn hơn 4 thì luôn gợi ý **Minivan**, không phụ thuộc quãng đường — theo đúng ba nhánh đề bài.)*

4. Hàm phải **`return`** một **chuỗi** tên xe (ví dụ `"Tesla"`), để bạn có thể `console.log(recommendedCar(...))` hoặc dùng kết quả ở chỗ khác.

### Gợi ý

- Khi cần **cả hai** điều kiện cùng đúng (ví dụ “ít hơn hoặc bằng 4 người” **và** “dưới 200 dặm”), dùng toán tử **`&&`**.
- Thứ tự các nhánh `if` / `else if` quan trọng: nên xử lý rõ ràng trường hợp **`familySize > 4`** (Minivan) — có thể đặt nhánh này **đầu** hoặc **cuối** tùy cách bạn cấu trúc code.

### Ví dụ khung code (tùy chọn)

```js
let familySize = 2;

function recommendedCar(familySize) {

}

console.log(recommendedCar(familySize, plannedDistanceToDrive));
```

Bạn có thể tạo file `.js` trong dự án (ví dụ `js-fundamentals/lessons/`) và chạy bằng `node`.

---

## Related topics in this course

| Topic | File in repo |
|-------|----------------|
| Logical operators | `11-logical-operators.md` |
| Conditional statements | `12-conditional-statements.md` |
| Functions | `14-functions.md` |

---

## Task

You need to create a JavaScript **function** that recommends which car a family should choose when making a reservation at a car rental service, based on **two variables**:

1. **Family size**
2. **Planned distance to drive** (in miles)

---

## Requirements

1. Create two variables named **`familySize`** and **`plannedDistanceToDrive`**.  
   Assign initial values, for example:
   - `familySize` → `2`
   - `plannedDistanceToDrive` → `100`

2. Create a function named **`recommendedCar`** and pass those variables as **arguments** when you call the function (or define parameters and pass values in — the requirement is that the function receives `familySize` and `plannedDistanceToDrive` as inputs).

3. Implement the logic with **conditional flow** (`if` / `else if` / `else`) and **logical operators** where needed:

   | Condition | Return value |
   |-----------|--------------|
   | `familySize` is **4 or less** **and** planned distance is **less than 200** miles | `"Tesla"` |
   | `familySize` is **4 or less** **and** planned distance is **200 or more** miles | `"Toyota Camry"` |
   | `familySize` is **more than 4** | `"Minivan"` |

   (If `familySize > 4`, the recommendation is always **Minivan** regardless of distance, per the rules above.)

4. The function should **`return`** the recommended car string (so you can `console.log` the result or use it elsewhere).

---

## Example skeleton (optional)

You may structure your solution like this (fill in the conditions):

```js
let familySize = 2;

function recommendedCar(familySize) {

}

console.log(recommendedCar(familySize, plannedDistanceToDrive));
```

---

## Hints

- Use **`&&`** when two conditions must both be true (e.g. family size ≤ 4 **and** distance &lt; 200).
- Order matters: handle **`familySize > 4`** (Minivan) clearly — often easiest as a separate branch first or last, depending on how you structure `if` / `else if`.

---

Good luck. / Chúc bạn làm bài tốt.
