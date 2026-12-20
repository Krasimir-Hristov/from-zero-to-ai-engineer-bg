# Функции в JavaScript (Ч. 2 — Advanced: Arrow Functions, SRP, Callbacks и Pure Functions)

## 1. Четирите записа на функция — ЗАЩО ги има и КЪДЕ се ползват през 2027?

В JavaScript има няколко начина да дефинираш една и съща функция:

```js
// 1. Function Declaration
function addDeclaration(a, b) {
  return a + b;
}

// 2. Function Expression
const addExpression = function (a, b) {
  return a + b;
};

// 3. Arrow Function (модерният стандарт)
const addArrow = (a, b) => {
  return a + b;
};

// 4. Arrow Function на 1 ред (implicit return — без {} и без return)
const addShort = (a, b) => a + b;

console.log(addDeclaration(5, 3), addExpression(5, 3), addArrow(5, 3), addShort(5, 3));
// 8 8 8 8
```

| Запис | Защо съществува | Къде се ползва през 2027 |
| :--- | :--- | :--- |
| **`Function Declaration`** | Класическият синтаксис в JS. Поддържа **Hoisting** (може да се вика преди реда, на който е дефинирана). | Главни функции на най-горно ниво във файла (чете се като вестник — основната логика отгоре, детайлите отдолу). |
| **`Function Expression`** | Позволява функцията да се прибере в `const` променлива (не може да се презапише случайно). | **Почти никъде вече на ръка** — заменена е от Arrow Function; важно е само да я разпознаваш в стар код. |
| **`Arrow Function`** (`=>`) | По-кратък, модерен синтаксис в `const`, без капаните на `this` *(разглеждаме при Класовете в Част 2 — TypeScript)*. | **Стандарт №1** в React, Next.js, TypeScript и Node.js за многоредова логика. |
| **1-редов `Arrow`** | Шорткът на Arrow Function с **implicit return** *(скрит return)* — махаш `{}` и думата `return`. | Постоянно за кратки сметки и **callbacks** (напр. при масиви `.map()` / `.filter()`). |

---

## 2. `Declaration` срещу `Arrow` — правилото за **Hoisting**

**Function Declaration** може да бъде извикана **преди** реда, на който е написана — това поведение се нарича **Hoisting** *(разглеждаме го в дълбочина във видео `#22`)*. **Arrow Function** и **Function Expression** (тъй като са в `const`) **не могат** да се викат преди реда, на който са създадени:

```js
sayHi(); // ✅ Работи (Hoisting)

function sayHi() {
  console.log("Hi!");
}

// sayBye(); // ❌ ReferenceError: Cannot access 'sayBye' before initialization
const sayBye = () => console.log("Bye!");
sayBye(); // ✅ Работи чак след дефиницията
```

---

## 3. **Separation of Concerns (SoC)** и **Single Responsibility Principle (SRP)**

Вместо да пишеш една огромна „Бог-функция“, която едновременно смята ДДС, добавя доставка и изпраща имейли, разбиваш логиката на **малки функции, всяка от които прави точно едно нещо** (**Single Responsibility Principle — SRP**, „принцип на единствената отговорност“):

```js
const addVat = (price) => price * 1.2;
const addShipping = (price) => price + 10;

const calculateCheckout = (price) => {
  const withVat = addVat(price);
  return addShipping(withVat);
};

const finalPrice = calculateCheckout(100);
console.log(`Final Price: ${finalPrice}`); // Final Price: 130
```

### Защо това е толкова важно в реални проекти?
- **Преизползваемост:** ако на друго място в сайта ти трябва само ДДС без доставка, викаш директно `addVat(100)`.
- **Четливост и поддръжка:** всяка малка функция се разбира и променя за секунди.
- **Лесно тестване:** всяка отделна сметка може да се тества самостоятелно.

---

## 4. **Callback Functions** и **Higher-Order Functions**

В JavaScript функциите са **First-Class Citizens** *(стойности от първи клас)* — можеш да ги пазиш в променливи и да ги **подаваш като аргументи на други функции**.

- **Callback Function** *(обратно извикване)* — функцията, която **подаваш като аргумент** (*„извикай ми я, когато приключиш“*).
- **Higher-Order Function** *(функция от по-висок ред)* — функцията, която **приема** друга функция като параметър (или връща функция).

```js
const sendEmail = (orderId) => console.log(`Email sent for order #${orderId}`);
const sendNotification = (orderId) => console.log(`Notification sent for order #${orderId}`);

const processOrder = (orderId, onComplete) => {
  console.log(`Processing order #${orderId}...`);
  onComplete(orderId); // Извикваме подадения callback
};

processOrder(101, sendEmail);
processOrder(102, sendNotification);
```

> **Чест капан:** Подавай callback функцията **БЕЗ скоби `()`** (`sendEmail`, а НЕ `sendEmail()`). Ако сложиш скоби, я изпълняваш веднага, вместо да я подадеш на `processOrder`!

---

## 5. **Pure Functions** *(чисти функции)* срещу **Side Effects** *(странични ефекти)*

### Аналогията с колата със затъмнени стъкла (Scope в двете посоки)
- **Отвън → навътре: НЕ МОЖЕ ❌** — кодът извън функцията не вижда локалните променливи вътре в нея.
- **Отвътре → навън: МОЖЕ ✅** — функцията вижда външни променливи (независимо дали са `let`, `const` или `var`), а ако са `let`, може и да ги променя!

Точно това променяне на външно състояние се нарича **Side Effect** *(страничен ефект)* и прави функцията **Impure** *(нечиста / непредвидима)*:

```js
// ❌ IMPURE — променя външната променлива totalScore (Side Effect)
let totalScore = 0;

const addScoreImpure = (points) => {
  totalScore = totalScore + points;
  return totalScore;
};

console.log(`Impure: ${addScoreImpure(10)}, then: ${addScoreImpure(10)}`);
// Impure: 10, then: 20  <-- Същият вход 10, различен резултат!

// ✅ PURE — работи САМО с параметрите си, не пипа нищо навън
const addScorePure = (currentScore, points) => currentScore + points;

console.log(`Pure: ${addScorePure(0, 10)}, then: ${addScorePure(0, 10)}`);
// Pure: 10, then: 10    <-- Винаги 100% предвидимо!
```

### Двете правила за **Pure Function**:
1. При един и същ вход **винаги** връща един и същ изход.
2. **Не предизвиква Side Effects** (не променя външни променливи, глобално състояние и т.н.).

---

## 6. 🔥 Реални въпроси от техническо интервю

1. **Каква е основната разлика между `Function Declaration` и `Arrow Function`?**
   > `Function Declaration` се **hoist-ва** (може да се извика преди реда на дефиниция), докато `Arrow Function` е в променлива (`const`) и хвърля `ReferenceError`, ако я извикаш по-рано. Освен това имат различно поведение за `this` *(разглеждаме при Класовете в Част 2 — TypeScript)*.
2. **Какво е Callback Function и какво е Higher-Order Function?**
   > **Callback** е функция, подадена като аргумент на друга функция, за да бъде извикана по-късно. Функцията, която приема callback (като `processOrder`, `.map()`, `.filter()`, `addEventListener`), се нарича **Higher-Order Function**.
3. **Защо подаваме `processOrder(101, sendEmail)` без скоби `()` след `sendEmail`?**
   > Без скоби подаваме **самата функция** (референция към нея), за да я извика `processOrder`, когато реши. Със скоби `sendEmail()` би я изпълнила веднага и би подала върнатата стойност (`undefined`).
4. **Какво е Pure Function и защо е важна в React / Unit тестването?**
   > Функция, която при един и същ вход винаги връща един и същ резултат и няма странични ефекти (**Side Effects**). Това я прави предвидима, без скрити бъгове и супер лесна за Unit тестване.
