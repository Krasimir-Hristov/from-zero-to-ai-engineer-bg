# Упражнения — 09. Debugging във VS Code

> **Правило:** Не поправяй кода „на око“ и не го пействай на AI с *„оправи го“*! Копирай кода във VS Code, сложи **Breakpoint** (червена точка), отвори **`JavaScript Debug Terminal`**, пусни **`node index.js`** и **хвани бъговете с очите си** в `Variables` и `Call Stack`.

---

## Задача 1: Двойният бъг в цикъла (`Breakpoint`, `Watch` & `F10`)

Правим игра, в която играчът минава **6 нива**. Всяко ниво дава `level * 50` XP (`50 + 100 + 150 + 200 + 250 + 300`). Общо след 6-те нива трябва да има точно **`1050` XP**, но кодът долу изкарва **`250`**!

```js
let totalXp = 0;

for (let level = 1; level < 6; level++) {
  const levelXp = level * 50;
  totalXp = levelXp;
}

console.log(`Total XP for 6 levels: ${totalXp}`);
```

**Твоята задача:**
1. Сложи **Breakpoint** на реда `const levelXp = level * 50;`.
2. В панела **Watch** добави израза **`level < 6`**.
3. Мини итерация по итерация с **`F10` (Step Over)** и наблюдавай как се променя `totalXp` в панела **Variables**.
4. Открий **и двата тихи логически бъга**, поправи ги и провери дали конзолата изписва:
   `Total XP for 6 levels: 1050`

---

## Задача 2: Бъг във функции (`Step Into F11` & `Call Stack`) + Бонус `Conditional Breakpoint`

### Част А — Счупената резервация за билети
Купуваме **4 билета** по **`25` евро** всеки, плюс фиксирана такса обслужване от **`5` евро**. Очакваната крайна сума е **`105`** (`4 * 25 + 5`), но програмата изкарва **`34`**:

```js
function getSubtotal(ticketPrice, count) {
  return ticketPrice + count;
}

function calculateBooking(ticketPrice, count) {
  const subtotal = getSubtotal(ticketPrice, count);
  const totalWithFee = subtotal + 5;
  return totalWithFee;
}

const finalTotal = calculateBooking(25, 4);
console.log(`Final booking total: ${finalTotal}`);
```

**Твоята задача:**
1. Сложи **Breakpoint** на реда `const finalTotal = calculateBooking(25, 4);`.
2. Използвай **`F11` (Step Into)** два пъти, за да влезеш чак вътре в `getSubtotal`.
3. Погледни **Call Stack** долу вляво — прочети го **отдолу нагоре** и виж реда на извикванията.
4. Открий бъга, поправи го и провери дали излиза `Final booking total: 105`.

### Част Б (Бонус) — `Conditional Breakpoint`
Копирай този цикъл и сложи **Conditional Breakpoint** (десен бутон → *Add Conditional Breakpoint...* → **`Enter`**), който спира **само на `itemId === 37`**:

```js
for (let itemId = 1; itemId <= 50; itemId++) {
  const price = itemId * 3;
  console.log(`Item #${itemId}: ${price}`);
}
```

Провери в панела **Variables** колко е стойността на `price`, когато дебъгерът спре на `itemId === 37` *(очакван резултат: `111`)*.

---

## 🤖 AI Ментор промпт (ако заседнеш)

Копирай това в ChatGPT / Claude / Gemini, **само ако заседнеш** — ще те насочи без да ти разваля практиката:

```text
Уча Debugging на JavaScript във VS Code (Breakpoints, Watch, Step Over F10, Step Into F11, Call Stack).
Работя по тази задача: [ПОСТАВИ ЗАДАЧАТА]
Ето какво виждам в Variables / Call Stack: [ОПИШИ КАКВО ВИЖДАШ]

НЕ ми давай готовия поправен код! Задай ми 1 насочващ въпрос на български на „ти“, който да ми помогне сам да видя на кой ред е логическият бъг.
```
