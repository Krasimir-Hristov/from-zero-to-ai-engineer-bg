# 13. Масиви в JavaScript (Ч. 2): `slice`, `splice`, `.sort()` и модерните `toSorted` / `toSpliced`

> **Ключовата идея:** Най-важният въпрос при методите за масиви в JavaScript е: **„Този метод променя ли оригиналния масив (мутира ли го), или връща ново копие?“** Запомниш ли разликата между **`slice` vs. `splice`**, капана на **`.sort()` при числа** и модерните безопасни близнаци **`.toSpliced()`** и **`.toSorted()`**, си спестяваш десетки коварни бъгове и минаваш класическите интервю въпроси без проблем.

---

## 1. Бърза таблица: Кой променя оригинала и кой НЕ?

| Метод | Променя ли оригиналния масив? | Какво връща? |
| :--- | :---: | :--- |
| **`.slice(start, end)`** | ❌ **НЕ** (пази оригинала) | Нов масив с изрязаното парче (или пълно копие при празен `.slice()`) |
| **`.splice(start, deleteCount, ...items)`** | ⚠️ **ДА** (мутира на живо!) | Масив с **изтритите** елементи |
| **`.toSpliced(start, deleteCount, ...items)`** | ❌ **НЕ** (модерен 2027) | Нов масив с приложената промяна |
| **`.sort(compareFn)`** | ⚠️ **ДА** (мутира на живо!) | Същия сортиран масив |
| **`.toSorted(compareFn)`** | ❌ **НЕ** (модерен 2027) | Нов сортиран масив |

---

## 2. `.slice(start, end)` — копие на парче (или на целия масив)

### Аргументи:
- **`start`** *(по избор)* — от кой индекс да започне (**влиза**). Отрицателно число (напр. `-2`) брои отзад напред. Без аргумент → започва от `0`.
- **`end`** *(по избор)* — до кой индекс да стигне (**НЕ влиза** — спира точно преди него). Без аргумент → реже до края.

```js
const products = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headphones"];

const firstTwo = products.slice(0, 2); // [ "Laptop", "Mouse" ]
const lastTwo = products.slice(-2);    // [ "Monitor", "Headphones" ]
const copy = products.slice();         // [ "Laptop", "Mouse", "Keyboard", "Monitor", "Headphones" ] (пълно копие!)

console.log(products);                 // Оригиналът си остава непокътнат!
```

---

## 3. `.splice(start, deleteCount, item1, ...)` — трие, вмъква и заменя НА ЖИВО

### Аргументи:
- **`start`** — от кой индекс започва промяната.
- **`deleteCount`** *(по избор)* — **КОЛКО броя** елементи да изтрие, тръгвайки от `start` *(⚠️ НЕ е краен индекс като при `slice`! При `0` не трие нищо; ако го пропуснеш изобщо, трие всичко от `start` до края)*.
- **`item1, item2, ...`** *(по избор)* — новите елементи, които да вмъкне на позиция `start`.

```js
const products = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headphones"];

// 1) Триене: от индекс 1 изтрий 2 броя ("Mouse", "Keyboard")
const removed = products.splice(1, 2);
console.log(removed);  // [ "Mouse", "Keyboard" ]
console.log(products); // [ "Laptop", "Monitor", "Headphones" ]

// 2) Триене без deleteCount -> изтрива ВСИЧКО от индекс 1 до края!
// products.splice(1); // остава само [ "Laptop" ]

// 3) Вмъкване (deleteCount = 0 -> нищо не трие):
products.splice(1, 0, "Webcam");
console.log(products); // [ "Laptop", "Webcam", "Monitor", "Headphones" ]

// 4) Замяна (deleteCount = 1 -> трие "Webcam", слага "Microphone"):
products.splice(1, 1, "Microphone");
console.log(products); // [ "Laptop", "Microphone", "Monitor", "Headphones" ]
```

---

## 4. `.toSpliced(start, deleteCount, ...items)` — модерният безопасен `splice`

Приема **100% същите аргументи** като `.splice()`, но **НЕ променя оригиналния масив** — връща нов масив с промяната (особено важно за React / Next.js state, където мутацията на оригинални масиви създава бъгове):

```js
const products = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headphones"];

const updatedProducts = products.toSpliced(1, 2);
console.log(updatedProducts); // [ "Laptop", "Monitor", "Headphones" ]
console.log(products);        // [ "Laptop", "Mouse", "Keyboard", "Monitor", "Headphones" ] (непокътнат!)
```

---

## 5. `.sort()` при текст vs. капанът при числа

### При текст (без аргумент):
`.sort()` сортира по азбучен ред (`A → Z`), като **променя оригиналния масив**:

```js
const products = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headphones"];
products.sort();
console.log(products); // [ "Headphones", "Keyboard", "Laptop", "Monitor", "Mouse" ]
```

### Капанът при числа:
По подразбиране `.sort()` превръща числата в **текст** и ги реди по азбучен ред (`"1"`, `"10"`, `"100"`, `"2"`, `"25"`):

```js
const prices = [10, 2, 1, 25, 100];

// ❌ БЕЗ callback функция — сортира като текст!
prices.sort();
console.log(prices); // [ 1, 10, 100, 2, 25 ]
```

### Фиксът — Callback Arrow функция `(a, b) => ...`:
Подаваме **callback arrow функция**, която приема по две числа (`a` и `b`):
- Резултат **`< 0`** (отрицателно) → `a` остава преди `b`
- Резултат **`> 0`** (положително) → `b` минава преди `a` (разменят си местата)
- Резултат **`0`** → не се местят

```js
const prices = [10, 2, 1, 25, 100];

// ✅ Ascending order (възходящ ред: от малко към голямо)
prices.sort((a, b) => a - b);
console.log(prices); // [ 1, 2, 10, 25, 100 ]

// ✅ Descending order (низходящ ред: от голямо към малко)
prices.sort((a, b) => b - a);
console.log(prices); // [ 100, 25, 10, 2, 1 ]
```

---

## 6. `.toSorted(compareFn)` — модерният безопасен `sort`

Приема **100% същия аргумент** като `.sort()` (включително callback arrow функцията за числа!), но **връща нов сортиран масив** и пази оригинала непокътнат:

```js
const prices = [10, 2, 1, 25, 100];

const sortedPrices = prices.toSorted((a, b) => a - b);
console.log(sortedPrices); // [ 1, 2, 10, 25, 100 ]
console.log(prices);       // [ 10, 2, 1, 25, 100 ] (оригиналът е непокътнат!)
```

---

## 🔥 3 реални интервю въпроса

1. **Каква е разликата между `.slice()` и `.splice()`?**
   - `.slice(start, end)` **НЕ променя оригиналния масив** — връща ново копие на изрязаното парче (а празен `.slice()` копира целия масив).
   - `.splice(start, deleteCount, ...items)` **променя (мутира) оригиналния масив директно**, вторият му аргумент е *брой елементи за триене* (не краен индекс), и връща масив с изтритите елементи.

2. **Какво ще върне `[10, 2, 1, 25, 100].sort()` и защо? Как го оправяш?**
   - Ще върне **`[1, 10, 100, 2, 25]`**, защото без compare функция `.sort()` обръща числата в стрингове и ги сортира лексикографски (по азбучен ред).
   - Оправя се с callback arrow функция: `.sort((a, b) => a - b)` за **Ascending order** и `.sort((a, b) => b - a)` за **Descending order**.

3. **Как да сортираш масив от числа, БЕЗ да променяш оригиналния масив?**
   - По модерния 2027 начин: **`prices.toSorted((a, b) => a - b)`**.
   - По класическия начин (за по-стари среди): **`prices.slice().sort((a, b) => a - b)`** (първо правиш копие с празен `.slice()`, после сортираш копието).
