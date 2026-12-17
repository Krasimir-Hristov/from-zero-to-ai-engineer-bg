# Упражнения: Условия (`if / else`, Nested `if` и `switch`)

> **Златно правило на роудмапа:** Напиши решенията **сам** — без AI да ти генерира кода. Ползвай AI само като ментор, който да ти обясни, ако зациклиш.

---

## Задача 1: Проверка за билет с `if / else if` и Nested `if` (Лесна)

1. Създай файл `cinema.js` във `VS Code`.
2. Създай променливи:
   - `const age = 16;`
   - `const hasParent = true;`
3. Напиши условие:
   - Ако `age >= 18` → отпечатай `"Full access - Ticket price: 15 BGN"`.
   - Иначе ако `age >= 12` → **вътре в този блок сложи Nested `if`**:
     - ако `hasParent` е `true` → отпечатай `"Access granted with parent - Ticket price: 10 BGN"`;
     - иначе → отпечатай `"Parent required for this movie"`.
   - Във всички останали случаи (`else`) → отпечатай `"Too young for this movie"`.
4. Тествай с различни стойности на `age` (`22`, `15`, `9`) и `hasParent` (`true` / `false`) с `node cinema.js`.

---

## Задача 2: Статус на поръчка със `switch` + тест на Fall-through (Средна)

1. Създай файл `order-status.js`.
2. Направи променлива `const status = "shipped";`.
3. Напиши **`switch (status)`** със следните случаи:
   - `"pending"` → `"Order received, waiting for confirmation."`
   - `"processing"` → `"Preparing your package..."`
   - `"shipped"` → `"Your package is on the way!"`
   - `"delivered"` → `"Package delivered. Enjoy!"`
   - `default` → `"Unknown order status."`
4. Пусни файла с `node order-status.js` и тествай поне 3 различни статуса (вкл. невалиден като `"cancelled"`).
5. **Експеримент:** Коментирай временно `break;` под `"shipped"`, пусни `node order-status.js`, за да видиш **Fall-through** на живо, и после върни `break;` обратно.

---

## 🤖 AI Ментор Промпт (копирай, ако зациклиш или искаш проверка)

```text
Уча JavaScript от нулата (роудмап за 2027) и току-що направих упражненията за условия (if / else, else if, Nested if и switch с break и default). Още НЕ съм учил цикли (for/while) или функции.

Ето моя код:
[ПОСТАВИ КОДА СИ ТУК]

Ето какво излиза в терминала (или грешката):
[ПОСТАВИ РЕЗУЛТАТА ИЛИ ГРЕШКАТА ТУК]

Правила за теб като мой ментор:
1. НЕ ми пиши директно готовото решение.
2. Провери дали редът на условията в if / else if е логичен и дали не съм забравил break или default в switch.
3. Ако има грешка, обясни ми с прости думи на български защо се получава и ми дай само насока как да я оправя сам.
4. Не използвай концепции, които още не съм учил (като цикли или функции).
```
