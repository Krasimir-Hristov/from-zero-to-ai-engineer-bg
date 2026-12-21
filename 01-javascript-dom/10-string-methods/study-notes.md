# 10. Методи за низове (String Methods), Method Chaining & AI Regex

> **Ключовата идея:** **Method** (*метод*) е готова вградена функция, която JavaScript ти дава наготово и я викаш с точка след текста (напр. `email.trim()`). Всички низове (**Strings**) в JavaScript са **Immutable (*неизменяеми*)** — нито един метод не променя оригиналния текст, а винаги връща **нов стринг**.

---

## 1. `.length` срещу индексиране от `0` със скоби `[]`

Всеки стринг е редица от символи. Има една критична разлика, която трябва да запомниш:
- **`.length`** *(свойство, без `()`)* брои **човешки** — от `1` до края (`"JavaScript".length` е **`10`**).
- **Индексите `[]`** броят **компютърно** — винаги започват от **`0`** (`0` до `9`)!

```js
// Индекси: 0 1 2 3 4 5 6 7 8 9
// Букви:   J a v a S c r i p t   (length = 10)
const text = "JavaScript";

console.log(text.length);          // 10
console.log(text[0]);              // "J" (първата буква)
console.log(text[4]);              // "S"
console.log(text[10]);             // undefined (няма индекс 10!)
console.log(text[text.length - 1]); // "t" (работи за ВСЯКА дължина!)
```

> **Универсалният трик за последния символ:** `text[text.length - 1]` винаги взима последната буква, независимо дали текстът е дълъг 5 или 500 символа.

---

## 2. Почистване и главни/малки букви (`trim`, `toLowerCase`, `toUpperCase`) + **Immutability**

### Капанът **Immutability** (*неизменяемост*)
Ако извикаш метод, без да запазиш резултата му в променлива, оригиналният стринг **остава непроменен**:

```js
const rawEmail = "   JavaScript@gmail.com    ";

rawEmail.trim(); // ❌ Резултатът изчезва — rawEmail НЕ се променя!
console.log(rawEmail); // "   JavaScript@gmail.com    "
```

### Поотделно:
```js
const rawEmail = "   JavaScript@gmail.com    ";

const cleanEmail = rawEmail.trim();        // маха интервалите отпред и отзад
const lowerEmail = cleanEmail.toLowerCase(); // "javascript@gmail.com"
const upperEmail = cleanEmail.toUpperCase(); // "JAVASCRIPT@GMAIL.COM"
```

### **Method Chaining** (*верижно извикване*)
Понеже `rawEmail.trim()` връща нов `String`, можеш веднага след него да сложиш точка и да закачиш следващия метод на **един ред** (чете се отляво надясно като поточна линия):

```js
const rawEmail = "   JavaScript@gmail.com    ";
const finalEmail = rawEmail.trim().toLowerCase();

console.log(`Final: ${finalEmail}`); // "Final: javascript@gmail.com"
```

> **💡 Pro Tip (капанът с автодопълването във VS Code):** По азбучен ред VS Code често предлага `toLocaleLowerCase()` преди `toLowerCase()`. За **имейли, кодове и API данни** винаги ползвай стандартното **`.toLowerCase()`** / **`.toUpperCase()`** — `toLocaleLowerCase()` се съобразява с локални езикови правила (напр. в турския език `"I"` става `"ı"` без точка и може да счупи имейли/логини!).

---

## 3. Търсене, рязане, замяна и цепене

| Метод | Какво прави | Пример | Резултат |
| :--- | :--- | :--- | :--- |
| **`.includes(str)`** | Проверява дали съдържа подниз | `"js@gmail.com".includes("@")` | `true` |
| **`.startsWith(str)`** | Проверява дали започва с подниз | `"javascript@gmail.com".startsWith("javascript")` | `true` |
| **`.endsWith(str)`** | Проверява дали завършва на подниз | `"javascript@gmail.com".endsWith("gmail.com")` | `true` |
| **`.slice(start, end)`** | Реже от `start` до `end` *(без `end`!)* | `"ORD-2027-99".slice(4, 8)` | `"2027"` |
| **`.replace(old, new)`** | Сменя **САМО първото** съвпадение | `"100 USD, 200 USD".replace("USD", "EUR")` | `"100 EUR, 200 USD"` |
| **`.replaceAll(old, new)`** | Сменя **ВСИЧКИ** съвпадения | `"100 USD, 200 USD".replaceAll("USD", "EUR")` | `"100 EUR, 200 EUR"` |
| **`.split(sep)`** | Разцепва текста на списък (Array) | `"js,ai,2027".split(",")` | `["js", "ai", "2027"]` |

### Внимание при `.replace()` vs. `.replaceAll()`
```js
const priceText = "100 USD, 200 USD, 300 USD";

console.log(`replace: ${priceText.replace("USD", "EUR")}`);
// "100 EUR, 200 USD, 300 USD"  <-- смени само първото!

console.log(`replaceAll: ${priceText.replaceAll("USD", "EUR")}`);
// "100 EUR, 200 EUR, 300 EUR"  <-- смени всички!
```

### Разцепване със `.split()`
```js
const priceText = "100 USD, 200 USD, 300 USD";
const splitted = priceText.split("USD");
console.log(splitted); // [ '100 ', ', 200 ', ', 300 ', '' ]
```
*(Квадратните скоби `[]` са списък / масив — **Array**, който разглеждаме в детайли във видео `#12`.)*

---

## 4. Regex през 2027 — AI го пише, ти знаеш `.test()` и `.match()`

**Regex** (*Regular Expression* — регулярен израз) е шаблон за търсене или валидация в текст (напр. `/^08\d{8}$/`). През 2027 **не го зубриш наизуст** — описваш на AI какво искаш да намериш, тестваш го (напр. на `regex101.com`) и знаеш **как да го използваш безопасно в JavaScript**:

### 1) `.test()` — за валидация (връща `true` или `false`)
```js
const phoneRegex = /^08\d{8}$/;

console.log(`Valid phone: ${phoneRegex.test("0888123456")}`); // true
console.log(`Invalid phone: ${phoneRegex.test("123456")}`);   // false
```

### 2) `.match()` — за изваждане на данни от текст (+ защита от `null`!)
```js
const message = "Hi, my order is #4829 and please call me on 0888123456!";
const phonePattern = /08\d{8}/;

const found = message.match(phonePattern);

if (found) {
  console.log(`Phone: ${found[0]}`); // "Phone: 0888123456"
} else {
  console.log("No phone");
}
```

- Когато **намери** съвпадение, `.match()` връща масив с детайли, където точният намерен текст винаги е на **`found[0]`**.
- Когато **НЕ намери нищо**, `.match()` връща **`null`**! Ако напишеш `found[0]` директно без `if (found)`, програмата крашва с `TypeError: Cannot read properties of null`.

---

## 5. 🔥 Реални въпроси от техническо интервю

1. **Променя ли `.trim()` или `.toLowerCase()` оригиналния стринг?**
   > **Не.** В JavaScript низовете (**Strings**) са **Immutable** (*неизменяеми*). Всеки стринг метод връща **нов** стринг, който трябва да запазиш в променлива.
2. **Каква е разликата между `.replace()` и `.replaceAll()`?**
   > **`.replace()`** заменя само **първото** намерено съвпадение в текста, докато **`.replaceAll()`** заменя **всички** съвпадения.
3. **Какво връща `.match()`, когато НЕ намери съвпадение, и какъв е капанът?**
   > Връща **`null`**. Капанът е да достъпиш директно `found[0]` без проверка (`if (found)`), което хвърля `TypeError` и чупи изпълнението на кода.
