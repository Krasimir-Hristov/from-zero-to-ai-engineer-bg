# Функции в JavaScript (Ч. 1 — Основи: DRY, Default параметри, `return` и Local Scope)

## 1. Какво е функция (**Function**) и принципът **DRY**?

**Функцията** е парче код с име, което опакова конкретна логика на едно място — подаваш ѝ входни данни, тя си върши работата и по желание ти връща резултат.

### Аналогия от реалния живот
Представи си **кафемашина**: пускаш ѝ кафе и вода, натискаш бутона и тя ти връща еспресо — не мелиш зърна и не кипваш вода на ръка всеки път.

### Принципът **DRY** (**Don't Repeat Yourself** — „не се повтаряй“)
Ако смяташ цената с 20% ДДС (**Value Added Tax — VAT**) на 3 продукта на ръка:

```js
const laptopPrice = 1000 * 1.2;
const mousePrice = 50 * 1.2;
const keyboardPrice = 150 * 1.2;
```

Ако утре ДДС-то се промени от `1.2` на `1.22`, трябва да търсиш и променяш числото навсякъде из проекта. С функция пишеш формулата **на едно място** и я извикваш колкото пъти искаш.

---

## 2. `Function Declaration`, `Parameters` vs. `Arguments` и капанът `NaN`

```js
function showProductPrice(productName, productPrice) {
  const total = productPrice * 1.2;
  console.log(`${productName} - ${total}`);
}

showProductPrice("Laptop", 1000);   // Laptop - 1200
showProductPrice("Mouse", 50);      // Mouse - 60
showProductPrice("Keyboard", 150);  // Keyboard - 180
showProductPrice("Monitor");        // Monitor - NaN  <-- КАПАН!
```

| Термин | Къде се намира | Какво представлява |
| :--- | :--- | :--- |
| **Parameters** *(параметри)* | В дефиницията на функцията (`productName, productPrice`) | „Празните кутийки“, които функцията очаква да получи. |
| **Arguments** *(аргументи)* | При извикването (`"Laptop", 1000`) | Реалните стойности, които подаваш вътре. |

### Защо `showProductPrice("Monitor")` връща `NaN`?
Когато изпуснеш аргумент, JavaScript автоматично слага **`undefined`** на негово място. След това `undefined * 1.2` дава **`NaN`** (**Not-a-Number** — „не е число“).

---

## 3. `Default Parameters` (стойности по подразбиране)

Можеш да зададеш резервна стойност директно в скобите на функцията (`productPrice = 0`):

```js
function showProductPrice(productName, productPrice = 0) {
  const total = productPrice * 1.2;
  console.log(`${productName} - ${total}`);
}

showProductPrice("Laptop", 1000); // Подаваме 1000 -> презаписва 0 -> 1200
showProductPrice("Monitor");      // Не подаваме цена -> взима default 0 -> 0 (край на NaN!)
```

- Ако **подадеш** аргумент → ползва се твоята стойност.
- Ако **не подадеш** аргумент (или подадеш `undefined`) → ползва се дефолтната стойност.

---

## 4. `return` срещу `console.log`

Честа грешка при начинаещи е да бъркат `console.log` с `return`:
- **`console.log(...)`** просто отпечатва текст в терминала — **не връща никаква стойност** за по-нататъшна работа.
- **`return`** връща реалната стойност обратно към мястото, откъдето е извикана функцията, за да я запазиш в променлива или да я използваш в нови сметки.

```js
function showProductPrice(productName, productPrice) {
  const total = productPrice * 1.2;
  return total;
  console.log("This will NEVER run!"); // Недостижим код (unreachable)
}

const result = showProductPrice("Phone", 500);
console.log(result); // 600
```

### Две златни правила за `return`:
1. **Функция БЕЗ `return` винаги връща `undefined`.**
2. **`return` прекратява функцията веднага** — всеки ред код след `return` в същия блок никога не се изпълнява.

---

## 5. Early Return (Guard Clauses — чист код за 2027)

Точно защото `return` веднага излиза от функцията, можеш да проверяваш невалидните случаи най-отгоре и да излизаш веднага — без излишни `else` блокове:

```js
function calculateTotal(price) {
  if (price <= 0) return 0; // Early Return — реже грешния вход веднага!

  const total = price * 1.2;
  return total;
}

console.log(calculateTotal(-50));  // 0
console.log(calculateTotal(1000)); // 1200
```

---

## 6. Local Scope (локален обхват)

Променлива, създадена **вътре** във функция, съществува **само вътре в нея** — отвън JavaScript не я вижда и хвърля `ReferenceError`. За да изкараш **стойността** навън, трябва да я върнеш с `return` и да извикаш функцията:

```js
function createSecret() {
  const secretCode = 12345;
  return secretCode;
}

// console.log(secretCode); // ❌ ReferenceError: secretCode is not defined

const myCode = createSecret(); // ✅ Извикваме функцията и хващаме върнатата стойност
console.log(myCode);           // 12345
```

---

## 7. 🔥 Реални въпроси от техническо интервю

1. **Какво става, ако извикаш функция в JavaScript с по-малко аргументи, отколкото параметри има?**
   > Липсващите параметри автоматично получават стойност **`undefined`** (освен ако нямат зададен **Default Parameter**). Ако ги ползваш в математика, получаваш `NaN`.
2. **Какво връща функция, която няма ключовата дума `return`?**
   > Винаги връща **`undefined`**.
3. **Ако дефинираш променлива с `var` вътре във функция, можеш ли да я достъпиш извън функцията?**
   > **Не!** `var` е **function-scoped** — изтича извън `if` и `for` блокове, но остава заключен вътре във функциите (точно както `let` и `const`).
