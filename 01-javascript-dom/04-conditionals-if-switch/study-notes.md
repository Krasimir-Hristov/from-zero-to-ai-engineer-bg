# Условия в JavaScript (`if / else`, `else if`, Nested `if` и `switch`)

## 1. Какво са условията (**Conditionals**)?

Условията позволяват на програмата да **взима решения** и да изпълнява различни блокове код според дадена ситуация.

### Аналогия от реалния живот
Представи си **разклонение на пътя**: *„Ако вали → вземи чадър; иначе → вземи слънчеви очила“*. В реални приложения условията стоят зад всяка бизнес логика — дали потребителят има достатъчно средства, дали е логнат, каква роля има или коя отстъпка да се приложи.

---

## 2. `if` и `else`

Всичко между къдравите скоби **`{ ... }`** се нарича **Code Block** (блок от код) и може да съдържа произволен брой редове:

```js
const balance = 100;
const productPrice = 80;

if (balance >= productPrice) {
  console.log("Purchase successful!");
} else {
  console.log("Not enough balance.");
}
```

- Ако условието в `if (...)` е `true` → изпълнява се първият блок.
- Ако е `false` → изпълнява се блокът на `else`.

---

## 3. `else if` и **Nested `if`** (вложен `if`)

Когато имаш повече от два варианта, добавяш **`else if`**. JavaScript проверява условията **от горе надолу и спира веднага на първото, което е `true`** — останалите отдолу не се проверяват.

Вътре в блока на един `if` или `else if` можеш да сложиш втори **`if / else`** — това се нарича **Nested `if`** (вложен `if`):

```js
const score = 82;

if (score >= 90) {
  console.log("Grade: Excellent (6)");
} else if (score >= 70) {
  // Nested if — допълнителна проверка вътре в блока
  if (score >= 80) {
    console.log("Grade: Very Good (5.50)");
  } else {
    console.log("Grade: Very Good (5)");
  }
} else if (score >= 50) {
  console.log("Grade: Good (4)");
} else {
  console.log("Grade: Failed");
}
```

> **Добра практика:** 1 ниво вложен `if` е напълно четливо и полезно. В реални проекти обаче избягвай да влагаш 4–5 `if`-а един в друг („пирамида“), защото кодът става труден за проследяване — тогава е по-чисто да комбинираш условия с `&&` или отделни `else if`.

---

## 4. `if` с логически оператори (`&&`, `||`, `!`) и Truthy / Falsy

В практиката често комбинираш условия с `&&` („И“), `||` („ИЛИ“) и `!` („НЕ“):

```js
const isLoggedIn = true;
const isAdmin = false;

if (isLoggedIn && isAdmin) {
  console.log("Welcome to Admin Panel");
} else if (isLoggedIn) {
  console.log("Welcome to User Profile");
} else {
  console.log("Please log in.");
}
```

### Проверка с Truthy / Falsy
Празният текст `""`, `null`, `undefined`, `0`, `false` и `NaN` са **Falsy**, затова можеш директно да проверяваш дали дадена стойност липсва с `!`:

```js
const inputName = "";

if (!inputName) {
  console.log("Error: Please enter a name!");
}
```

---

## 5. `switch` (+ капанът **Fall-through**)

Когато сравняваш **една и съща променлива** с множество **точни стойности** (напр. потребителска роля, статус на поръчка, ден от седмицата), `switch` е по-подреден от дълга верига `else if`:

```js
const role = "editor";

switch (role) {
  case "admin":
    console.log("Full system access");
    break;
  case "editor":
    console.log("Can edit content");
    break;
  case "user":
    console.log("Read-only access");
    break;
  default:
    console.log("Unknown role - no access");
}
```

### Ключови правила за `switch`:
- Под капака `switch` винаги сравнява със **строго равенство (`===`)**.
- **`break`** спира изпълнението и излиза от `switch`-а.
- **`default`** работи като `else` — изпълнява се, ако нито един `case` не съвпадне.

### 🔥 Капанът на `switch` — забравен `break` (**Fall-through**)
Ако пропуснеш `break;` в даден `case`, JavaScript **не спира**, а „пропада“ надолу и изпълнява и следващите `case`-ове, докато не срещне `break` или края на `switch`-а:

```js
const role = "editor";

switch (role) {
  case "editor":
    console.log("Can edit content");
    // ❌ Липсва break! Кодът продължава надолу в следващия case!
  case "user":
    console.log("Read-only access");
    break;
}
// Изход:
// Can edit content
// Read-only access
```

---

## 6. Кога кое да използваш?

| Инструмент | Кога е най-подходящ |
| :--- | :--- |
| **Тернарен оператор (`? :`)** | Кратък избор между 2 стойности на **един ред**. |
| **`if / else if / else`** | Диапазони (`score >= 80`), сложни условия с `&&` / `||`, много редове логика. |
| **`switch`** | Сравнение на **1 променлива** срещу **3+ точни стойности** (`"admin"`, `"editor"`, `"user"`). |

---

## 7. Чести грешки за начинаещи

1. **Едно `=` вместо `===` в `if`:** `if (x = 5)` **презаписва** променливата вместо да сравнява (при `const` хвърля грешка, но при `let` прави тих бъг!). Винаги пиши `===`.
2. **Грешен ред при `else if`:** Ако напишеш `if (score >= 50)` преди `else if (score >= 90)`, числото `95` ще спре още на първия блок (`>= 50`) и никога няма да стигне до `>= 90`!
3. **Забравен `break` в `switch`:** Води до нежелано изпълнение на долните `case` блокове (**Fall-through**).
