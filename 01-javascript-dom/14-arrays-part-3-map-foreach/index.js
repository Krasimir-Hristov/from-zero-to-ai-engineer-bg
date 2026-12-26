// const pricesWithVat = prices.map((price) => price * 1.2)
// console.log(pricesWithVat);
// console.log(prices);
// const labels = prices.map((price, index) => `${index + 1}. ${price} EUR.`)
// console.log(labels);
// const promoPrices = prices.map((price) => {
//   if (price >= 100) {
//     return price * 0.8
//   }
//   return price
// })
// const formattedPrices = prices.map((price) => {
//   const withVat = price * 1.2;
//   return `${withVat.toFixed(2)} EUR.`
// })
// console.log(formattedPrices);

const prices = [10, 40, 60, 120, 5, 250]

const result = prices.forEach((price, index) => {
  return `Item ${index + 1}: ${price} EUR`
})
console.log(result);



