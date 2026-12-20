# Упражнения: Функции в JavaScript (Ч. 2 — Advanced)

> **Златно правило на роудмапа:** Напиши решенията **сам** — без AI да ти генерира кода. Ползвай AI само като ментор, който да ти обясни, ако зациклиш.

---

## Задача 1: Arrow Functions и Separation of Concerns (Лесна)

1. Създай файл `checkout.js` във `VS Code`.
2. Напиши две 1-редови **Arrow функции** с `implicit return` (без `{}` и без `return`), всяка от които върши точно **1 работа**:
   - `const applyDiscount = (price) => price * 0.9` *(10% отстъпка)*
   - `const addDelivery = (price) => price + 8` *(доставка 8)*
3. Напиши главна Arrow функция `const calculateOrder = (price) => { ... }`, която:
   - първо прилага `applyDiscount(price)`;
   - след това добавя доставка с `addDelivery(...)`;
   - връща крайната цена с `return`.
4. Отпечатай в терминала и двата резултата с `node checkout.js`:
   - само `applyDiscount(200)` *(трябва да е `180`)*;
   - цялата поръчка `calculateOrder(200)` *(трябва да е `188`)*.

---

## Задача 2: Callback Function + Превръщане на Impure в Pure Function (Средна)

1. Създай файл `callbacks-and-pure.js`.
2. **Част А (Callbacks & Higher-Order Function):**
   - Напиши две 1-редови Arrow функции:
     ```js
     const onSuccess = (username) => console.log(`Welcome, ${username}!`)
     const onError = (username) => console.log(`Access denied for ${username}.`)
     ```
   - Напиши Higher-Order функция `const checkAccess = (username, isAllowed, successCallback, errorCallback) => { ... }`:
     - ако `isAllowed` е `true` → извикай `successCallback(username)`;
     - иначе → извикай `errorCallback(username)`.
   - Извикай `checkAccess` два пъти — веднъж с `true` и веднъж с `false` *(внимавай да подадеш `onSuccess` и `onError` **без скоби `()`**!)*.
3. **Част Б (Pure Function):**
   - Погледни тази **Impure** функция (променя външната променлива `balance`):
     ```js
     let balance = 100
     const withdrawImpure = (amount) => {
       balance = balance - amount
       return balance
     }
     ```
   - Напиши нейната **Pure** версия: `const withdrawPure = (currentBalance, amount) => ...`, която **не пипа** външния `balance`.
   - Извикай `withdrawPure(100, 30)` два пъти в `console.log` и се увери, че и двата пъти връща точно `70`.

---

## 🤖 AI Ментор Промпт (копирай, ако зациклиш или искаш проверка)

```text
Уча JavaScript от нулата (роудмап за 2027) и току-що направих упражненията за Arrow Functions, Separation of Concerns (SRP), Callbacks / Higher-Order Functions и Pure Functions. Още НЕ съм учил масиви (методи като map/filter), обекти в детайли, Closures, this или async/await.

Ето моя код:
[ПОСТАВИ КОДА СИ ТУК]

Ето какво излиза в терминала (или грешката):
[ПОСТАВИ РЕЗУЛТАТА ИЛИ ГРЕШКАТА ТУК]

Правила за теб като мой ментор:
1. НЕ ми пиши директно готовото решение.
2. Провери дали правилно пиша Arrow функции с implicit return, дали подавам callback-ите без скоби () и дали Pure функцията ми наистина не променя външни променливи.
3. Ако има грешка, обясни ми с прости думи на български защо се получава и ми дай само насока как да я оправя сам.
4. Не използвай концепции, които още не съм учил (като map/filter, обекти, Closures, this или async/await).
```
