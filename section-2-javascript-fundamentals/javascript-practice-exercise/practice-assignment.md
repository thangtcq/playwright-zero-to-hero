# Coding Exercise 1 — JavaScript Practice Exercise

**Car rental recommendation (family size & distance)**

## Table of contents

- Introduction
- Related topics in this course
- Task
- Requirements
- Example skeleton (optional)
- Hints

---

## Introduction

This exercise summarizes the basics from **Section 2: JavaScript Fundamentals**. You will use **logical operators**, **conditional statements**, and **functions**.

You will build a small **car rental recommendation** based on **family size** and **planned distance to drive** (miles).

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
let plannedDistanceToDrive = 100;

function recommendedCar(familySize, plannedDistanceToDrive) {
  // your logic here
}

console.log(recommendedCar(familySize, plannedDistanceToDrive));
```

You can create a `.js` file in your project (for example under `js-fundamentals/lessons/`) and run it with `node`.

---

## Hints

Please read the requirements **very carefully**.

For example: **"four or less"** is not the same as **"less than four"**. Or **"more than four"** is not the same as **"four or more."**

Write the code for the logic of the function **requirement by requirement**. Try different values for variables `familySize` and `plannedDistanceToDrive`, run the code, and see what it's doing.

You will need to try **all combinations** below, making sure your code follows the requirements:

1. `familySize` **3** and `plannedDistanceToDrive` **199**
2. `familySize` **3** and `plannedDistanceToDrive` **200**
3. `familySize` **3** and `plannedDistanceToDrive` **201**
4. `familySize` **4** and `plannedDistanceToDrive` **199**
5. `familySize` **4** and `plannedDistanceToDrive` **200**
6. `familySize` **4** and `plannedDistanceToDrive` **201**
7. `familySize` **5** and `plannedDistanceToDrive` **199**
8. `familySize` **5** and `plannedDistanceToDrive` **200**
9. `familySize` **5** and `plannedDistanceToDrive` **201**

---

Good luck.
