# 12. Масиви в JavaScript (Ч. 1 — Основи)

> **Ключовата идея:** Масивът (**`Array`**) е подреден списък от стойности в квадратни скоби `[]`. В реалните приложения почти винаги работиш със списъци — продукти в магазин, потребители, постове, чат съобщения. В Част 1 от 4-те видеа за масиви покриваме основите: индексиране от `0`, промяна с `const`, обхождане с `for...of` и базовите методи за работа със списъци.

---

## 1. Синтаксис, индекси (`[0]`) и `.length`

Масивът се записва с квадратни скоби `[]`, като елементите се разделят със запетая. Както при стринговете, **JavaScript винаги брои индексите от `0`**:

```js
const products = ["Laptop", "Mouse", "Keyboard"];

console.log(products[0]);                   // "Laptop" (първи елемент)
console.log(products[1]);                   // "Mouse"  (втори елемент)
console.log(products[4]);                   // undefined (няма такъв индекс)
console.log(products.length);               // 3 (брой елементи)

// Последният елемент динамично:
console.log(products[products.length - 1]); // "Keyboard" (класически начин)
console.log(products.at(-1));               // "Keyboard" (модерен 2027 начин)
```

---

## 2. Промяна на елемент и защо `const` го позволява

За разлика от стринговете, елементите вътре в масив могат да се променят директно по индекс:

```js
const products = ["Laptop", "Mouse", "Keyboard"];

products[0] = "Car";
products[1] = "Gosho";
console.log(products); // [ "Car", "Gosho", "Keyboard" ]

// ❌ Това обаче гърми с TypeError: Assignment to constant variable!
// products = ["Car", "Dog"];
```

> **Правилото на кутията за `const`:** Мисли за масива като за **кутия**. `const` заключва самата кутия — не можеш да я замениш с друга (`products = [...]`), но можеш спокойно да сменяш, добавяш и махаш нещата **вътре** в нея.

---

## 3. Обхождане на масив: `for` vs. `for...of`

| Цикъл | Кога го ползваш | Пример |
| :--- | :--- | :--- |
| **Класически `for`** | Когато ти трябва **индексът `i`** (напр. за номериране `1.`, `2.`, `3.`). | `for (let i = 0; i < products.length; i++)` |
| **Модерен `for...of`** | В 90% от случаите — когато просто искаш **всеки елемент** един по един, без да мислиш за `i` и `.length`. | `for (const product of products)` |

```js
const products = ["Laptop", "Mouse", "Keyboard"];

// Класически for (когато ти трябва индексът):
for (let i = 0; i < products.length; i++) {
  console.log(`${i + 1}. ${products[i]}`);
}

// Модерен for...of (най-чистият начин):
for (const product of products) {
  console.log(product);
}
```

---

## 4. Основни методи за масиви (най-използвани всеки ден)

### Добавяне и махане в края: `.push()` и `.pop()`

```js
const products = ["Laptop", "Mouse", "Keyboard"];

// Добавя елемент най-отзад (променя оригиналния масив):
products.push("Monitor");
console.log(products); // [ "Laptop", "Mouse", "Keyboard", "Monitor" ]

// Маха последния елемент И го връща (удобно за Undo логика):
const removed = products.pop();
console.log(`Removed: ${removed}`); // "Removed: Monitor"
console.log(products);              // [ "Laptop", "Mouse", "Keyboard" ]
```

### Проверка дали елементът е вътре: `.includes()`

Връща **`true`** или **`false`** — идеално за `if` проверки. Прави разлика между малки и главни букви (**case-sensitive**)!

```js
const products = ["Laptop", "Mouse", "Keyboard"];

console.log(products.includes("Laptop")); // true
console.log(products.includes("laptop")); // false (малка буква!)

if (products.includes("Mouse")) {
  products.push("Monitor");
}
```

### Слепване на масив в текст: `.join()`

Точно **обратното на `.split()`** (от видео `#10`). Събира всички елементи в един **`string`** с разделител по твой избор:

```js
const products = ["Laptop", "Mouse", "Keyboard"];

const joined = products.join(", ");
console.log(joined);                // "Laptop, Mouse, Keyboard"
console.log(products.join(" | "));  // "Laptop | Mouse | Keyboard"
console.log(products.join(" $ "));  // "Laptop $ Mouse $ Keyboard"
console.log(typeof joined);         // "string"
```

---

## 5. Набързо за разпознаване: `.unshift()`, `.shift()` и `.indexOf()`

Срещат се по-рядко от `push` и `includes`, но ще ги виждаш постоянно в чужд код:

| Метод | Какво прави | Какво връща | Бележка |
| :--- | :--- | :--- | :--- |
| **`.unshift(item)`** | Добавя елемент **отпред** (индекс `0`). | Новата дължина | По-бавно при големи списъци — мести всички останали индекси с `+1`. |
| **`.shift()`** | Маха **първия** елемент отпред. | Премахнатия елемент | Като опашка в магазин: първият дошъл, първият обслужен. |
| **`.indexOf(item)`** | Търси на кой **индекс** е елементът (със строго равенство `===`). | Индекса или **`-1`** ако го няма | По-старият брат на `.includes()`, полезен когато ти трябва точната позиция. |

```js
const products = ["Laptop", "Mouse", "Keyboard", true];

products.unshift("TOP Price");      // добавя най-отпред
const first = products.shift();     // маха "TOP Price" отпред

console.log(products.indexOf("Mouse")); // 1
console.log(products.indexOf(true));    // 3
console.log(products.indexOf("Phone")); // -1 (няма го в масива!)
```
