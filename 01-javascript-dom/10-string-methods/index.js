// const text = "JavaScriptasasdsdafiewqoifuqoiufewq"
// console.log(text[0]);
// console.log(text[4]);
// console.log(text[10]);
// console.log(text[text.length - 1]);

// const rawEmail = "   JavaScript@gmail.com    "
// const finalEmail = rawEmail.trim().toLowerCase()
// console.log(`Final: ${finalEmail}`);

// const cleanEmail = rawEmail.trim()
// const lowerEmail = cleanEmail.toLowerCase()
// const upperEmail = cleanEmail.toUpperCase()

// console.log(`Dirty: ${rawEmail}`);
// console.log(`Clean:${cleanEmail}`);
// console.log(`Lower:${lowerEmail}`);
// console.log(`Upper:${upperEmail}`);

// const rawEmail = "   JavaScript@gmail.com    "
// const finalEmail = rawEmail.trim().toLowerCase()

// console.log(`Has @: ${finalEmail.includes("@")}`);
// console.log(`Start with @: ${finalEmail.startsWith("javascript")}`);
// console.log(`End with @: ${finalEmail.endsWith("gmail.com")}`);

// const orderCode = "ORD-2027-99"
// const year = orderCode.slice(4, 8)
// console.log(year);

// const priceText = "100 USD, 200 USD, 300 USD"
// console.log(`replace: ${priceText.replace("USD", "EUR")}`);
// console.log(`replace all: ${priceText.replaceAll("USD", "EUR")}`);

// const splited = priceText.split("USD")
// console.log(splited);

// const phoneRegex = /^08\d{8}$/

// console.log(`Valid phone: ${phoneRegex.test('0888123456')}`);
// console.log(`Invalid phone: ${phoneRegex.test('123456')}`);

const message = "Hi, my order is #4829 and please call me on 0888123456!"
const phonePattern = /08\d{8}/

const found = message.match(phonePattern)

if (found) {
  console.log(`Phone: ${found[0]}`);

} else {
  console.log("No phone");

}
console.log(found);





