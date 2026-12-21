# 09. Debugging във VS Code (Breakpoints, Watch, Step Over / Into & Call Stack)

> **Ключовата идея:** **Debugger**-ът (*дебъгър*) във Visual Studio Code е бутон **„Пауза“** за кода ти. Вместо да гадаеш защо една сметка излиза грешна, да лепиш десетки `console.log`-ове или да оставяш AI да пренаписва половината файл, спираш програмата на точния ред и виждаш в реално време стойността на всяка променлива.

---

## 1. Какво е **Bug** и защо Debugger-ът е задължителен през 2027?

- **Bug (бъг)** е грешка в логиката на кода. Най-коварните бъгове **не гърмят с червена грешка в терминала** — кодът си минава успешно, но връща грешен резултат (например `100` вместо `150` или `-2280` вместо `96`).
- **Здравословният навик за учене:**
  1. Когато нещо смята грешно, **първо опитай сам да го хванеш с Debugger-а** — така разбираш реално как работи кодът ти.
  2. Ако питаш AI, първо го попитай **откъде идва грешката и защо се получава**, вместо просто *„оправи го“*.
  3. В по-големи проекти AI често влиза в **омагьосан кръг (луп)** — поправя един проблем, а междувременно чупи друго, което вече е работело. Debugger-ът ти дава 100% контрол да видиш точния ред на проблема за секунди.

---

## 2. Стартиране на Debugger-а във VS Code (с 0 настройки)

Не ти трябва `launch.json` файл! Най-чистият и безотказен начин във VS Code е **`JavaScript Debug Terminal`**:

1. **Сложи Breakpoint (червена точка):** кликни вляво от номера на реда (или натисни **`F9`**).
   > **Ако не виждаш празна лента за червени точки вляво от цифрите:** отвори Settings (`Ctrl + ,`), потърси **`glyph margin`** и сложи отметка на **`Editor: Glyph Margin`**.
2. Отвори панела **Run and Debug** вляво (`Ctrl + Shift + D` — иконата с Play + буболечка), за да виждаш **Variables**, **Watch** и **Call Stack**.
3. В терминала долу цъкни **стрелката надолу (`v`)** точно до **`+`** → избери **`JavaScript Debug Terminal`**.
4. Вътре в него пусни обичайното **`node index.js`** — кодът автоматично ще замръзне на червената точка! *(Важно: в обикновения PowerShell терминал дебъгерът НЕ се закача.)*

---

## 3. Клавишите и бутоните, които ти трябват всеки ден

| Действие | Клавиш | Какво прави |
| :--- | :---: | :--- |
| **Toggle Breakpoint** 🔴 | клик или `F9` | Слага / маха пауза на текущия ред |
| **Continue** ▶️ | **`F5`** | Продължава до следващия Breakpoint (или до края) |
| **Step Over** ⏭️ | **`F10`** | Изпълнява текущия ред и слиза 1 ред надолу *(прескача функциите отгоре)* |
| **Step Into** ⬇️ | **`F11`** | **Влиза ВЪТРЕ** във функцията, извикана на текущия ред |
| **Step Out** ⬆️ | **`Shift + F11`** | Излиза обратно от текущата функция към мястото, откъдето е извикана |
| **Stop** ⏹️ | **`Shift + F5`** | Спира дебъгера |

---

## 4. Пример #1: Проследяване на цикъл итерация по итерация (`Off-by-One` бъг)

Искаме да съберем спестявания за 5 дни (`10 + 20 + 30 + 40 + 50 = 150`), но кодът връща **`100`**:

```js
let totalSaved = 0;

for (let day = 1; day < 5; day++) { // ❌ Бъг: спира при day = 4!
  const dailyAmount = day * 10;
  totalSaved += dailyAmount;
}

console.log(`Total saved for 5 days: ${totalSaved}`); // 100
```

Като сложим **Breakpoint** на `const dailyAmount = day * 10;`, добавим **`day < 5`** в панела **Watch** и цъкаме **`F10` (Step Over)**, виждаме на живо всяка итерация:

| Итерация | `day` | `day < 5` (Watch) | `dailyAmount` | `totalSaved` |
| :---: | :---: | :---: | :---: | :---: |
| 1 | `1` | `true` | `10` | `10` |
| 2 | `2` | `true` | `20` | `30` |
| 3 | `3` | `true` | `30` | `60` |
| 4 | `4` | `true` | `40` | `100` |
| 5 | `5` | **`false`** | *(не влиза!)* | **`100`** |

Това е класическият **Off-by-One bug** (*грешка с единица*). Сменяме `<` на `<=`:

```js
let totalSaved = 0;

for (let day = 1; day <= 5; day++) { // ✅ Ден 5 вече влиза
  const dailyAmount = day * 10;
  totalSaved += dailyAmount;
}

console.log(`Total saved for 5 days: ${totalSaved}`); // 150
```

---

## 5. Пример #2: Влизане във функции (`Step Into F11` & `Call Stack`)

Имаме 2 разделени функции (*Separation of Concerns*): `applyDiscount` смята отстъпката, а `calculateCheckout` вика нея и добавя **20% ДДС (`* 1.2`)**. За продукт от `100` с `20%` отстъпка очакваме `80 * 1.2 = 96`, но получаваме **`-2280`**:

```js
function applyDiscount(price, discountPercent) {
  const discount = price * discountPercent; // ❌ 100 * 20 = 2000!
  return price - discount;
}

function calculateCheckout(price, discountPercent) {
  const discountedPrice = applyDiscount(price, discountPercent);
  const priceWithVat = discountedPrice * 1.2;
  return priceWithVat;
}

const total = calculateCheckout(100, 20);
console.log(`Final checkout price: ${total}`); // -2280
```

### Защо `F10` не стига и как ни помага `F11` + `Call Stack`:
- Ако на `const total = calculateCheckout(100, 20);` натиснеш **`F10` (Step Over)**, дебъгерът изпълнява цялата функция наведнъж и директно получаваш `-2280`, без да видиш къде вътре се чупи.
- Ако натиснеш **`F11` (Step Into)** два пъти, влизаш първо в `calculateCheckout`, а после вътре в `applyDiscount`.
- Погледни панела **`Call Stack`** (*купчина от извиквания*) — **чете се ОТДОЛУ НАГОРЕ** (като купчина чинии):
  ```text
  global.applyDiscount      ← най-отгоре (където си на пауза СЕГА)
  global.calculateCheckout  ← кой е извикал applyDiscount
  <anonymous>               ← най-отдолу (главният файл index.js)
  ```
  *(Представката `global.` просто показва, че функцията е дефинирана на най-горно ниво във файла.)*
- С едно **`F10`** вътре в `applyDiscount` в **Variables** веднага светва `discount = 2000`. Поправяме формулата на `discountPercent / 100` и излизаме обратно с **`Shift + F11` (Step Out)**:

```js
function applyDiscount(price, discountPercent) {
  const discount = price * (discountPercent / 100); // ✅ 100 * 0.2 = 20
  return price - discount;
}

function calculateCheckout(price, discountPercent) {
  const discountedPrice = applyDiscount(price, discountPercent);
  const priceWithVat = discountedPrice * 1.2;
  return priceWithVat;
}

const total = calculateCheckout(100, 20);
console.log(`Final checkout price: ${total}`); // 96
```

---

## 6. Pro трик: `Conditional Breakpoint` (спиране само при условие)

Ако имаш цикъл със **100 поръчки** и бъгът е чак на `#73`, не цъкай `F10` 73 пъти:

```js
for (let orderId = 1; orderId <= 100; orderId++) {
  const orderTotal = orderId * 5;
  console.log(`Processing order #${orderId}: ${orderTotal}`);
}
```

1. **Десен бутон** вляво от цифрата на реда с `console.log(...)` → **`Add Conditional Breakpoint...`**.
2. Напиши условието **`orderId === 73`** и задължително натисни **`Enter`** *(червената точка получава знак **`=`** вътре)*.
3. Пусни `node index.js` в `JavaScript Debug Terminal` → прелита през `1..72` за миг и спира **точно на `orderId = 73`** (`orderTotal = 365`).

---

## 7. Чести капани във VS Code

- **Пускаш `node index.js` в обикновения `powershell`:** Breakpoint-ите се игнорират. Винаги ползвай **`JavaScript Debug Terminal`**.
- **Забравен Breakpoint върху закоментиран ред:** Ако закоментираш код, без да махнеш червената му точка, Node.js я плъзга надолу до първия активен ред. Ползвай иконката **`Remove All Breakpoints`** в панела `Breakpoints` долу вляво, за да чистиш наведнъж.
- **Незатворен Conditional Breakpoint:** Ако напишеш условието, но забравиш да натиснеш **`Enter`**, точката не се записва.

---

## 8. 🔥 Реални въпроси от техническо интервю

1. **Защо ползваме Debugger вместо да слагаме `console.log` навсякъде (или сляпо да оставяме AI да поправя)?**
   > С дебъгера спираш изпълнението на пауза, виждаш всички променливи и извиквания наведнъж без да променяш кода (няма риск да забравиш `console.log`-ове в продукция) и намираш точния ред на проблема, без AI да влезе в луп и да счупи работеща логика.
2. **Каква е разликата между `Step Over (F10)` и `Step Into (F11)`?**
   > **`Step Over (F10)`** изпълнява текущия ред и прескача извиканата функция отгоре като една стъпка. **`Step Into (F11)`** влиза **вътре** във функцията, за да я проследиш ред по ред.
3. **Какво е `Call Stack`?**
   > Структурата (купчината) от активни функции в момента на изпълнение — чете се **отдолу нагоре** (последната извикана функция е най-отгоре; като приключи с `return`, се маха отгоре). Това е и основата на **Event Loop**-а в JavaScript.
