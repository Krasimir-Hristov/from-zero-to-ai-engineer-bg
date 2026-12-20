# Упражнения: Функции в JavaScript (Ч. 1 — Основи)

> **Златно правило на роудмапа:** Напиши решенията **сам** — без AI да ти генерира кода. Ползвай AI само като ментор, който да ти обясни, ако зациклиш.

---

## Задача 1: Калкулатор за отстъпка с `Default Parameter`, `return` и Early Return (Лесна)

1. Създай файл `discount.js` във `VS Code`.
2. Напиши функция `function applyDiscount(price = 0, discount = 0.1)`:
   - Най-отгоре добави **1 ред Early Return**: ако `price <= 0`, върни веднага `0`.
   - Иначе сметни отстъпката (`const discountAmount = price * discount`) и върни с **`return`** крайната цена (`price - discountAmount`).
3. Извикай функцията, запази резултатите в променливи и ги отпечатай с `console.log`:
   - `applyDiscount(200)` *(ползва default `0.1` = 10% → трябва да върне `180`)*
   - `applyDiscount(200, 0.25)` *(подаваш 25% → трябва да върне `150`)*
   - `applyDiscount(-50)` *(Early Return → `0`)*
   - `applyDiscount()` *(ползва default `price = 0` → `0`, без `NaN`!)*
4. Пусни файла с `node discount.js`.

---

## Задача 2: Цени на билети с Early Return + тест на Local Scope (Средна)

1. Създай файл `ticket.js`.
2. Напиши функция `function getTicketPrice(age)`, която използва **Early Return** *(без нито един `else`)*:
   - ако `age < 0` → `return "Invalid age!"`
   - ако `age < 12` → `return "Child ticket: 5 EUR"`
   - ако `age < 18` → `return "Student ticket: 8 EUR"`
   - накрая → `return "Adult ticket: 12 EUR"`
3. Извикай функцията с `-3`, `8`, `16` и `25` и отпечатай върнатите стойности с `console.log`.
4. **Експеримент за Local Scope:**
   - Вътре в `getTicketPrice` добави `const secretTag = "VIP"`.
   - Извън функцията опитай да напишеш `console.log(secretTag)` и пусни `node ticket.js`, за да видиш грешката `ReferenceError` на живо.
   - След това изтрий или коментирай `console.log(secretTag)`, за да работи файлът чисто.

---

## 🤖 AI Ментор Промпт (копирай, ако зациклиш или искаш проверка)

```text
Уча JavaScript от нулата (роудмап за 2027) и току-що направих упражненията за основи на функциите (Function Declaration, Parameters vs Arguments, Default Parameters, return, Early Return и Local Scope). Още НЕ съм учил Arrow функции, Callbacks, масиви (методи) или обекти в детайли.

Ето моя код:
[ПОСТАВИ КОДА СИ ТУК]

Ето какво излиза в терминала (или грешката):
[ПОСТАВИ РЕЗУЛТАТА ИЛИ ГРЕШКАТА ТУК]

Правила за теб като мой ментор:
1. НЕ ми пиши директно готовото решение.
2. Провери дали правилно връщам стойности с return (вместо само console.log), дали Default параметрите и Early Return работят правилно при всички тестови случаи.
3. Ако има грешка, обясни ми с прости думи на български защо се получава и ми дай само насока как да я оправя сам.
4. Не използвай концепции, които още не съм учил (като Arrow функции, Callbacks, масиви или обекти).
```
