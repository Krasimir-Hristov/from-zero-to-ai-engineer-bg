// const laptopPrice = 1000 * 1.2
// const mousePrice = 50 * 1.2
// const keyboardPrice = 150 * 1.2
// console.log(laptopPrice);
// console.log(mousePrice);
// console.log(keyboardPrice);
// DRY
// function showProductPrice(productName, productPrice) {
//   const total = productPrice * 1.2
//   console.log(`${productName} - ${total}`);

// }

// showProductPrice("Laptop", 1000)
// showProductPrice("Mouse", 50)
// showProductPrice("Keyboard", 150)
// showProductPrice("Monitor")

// function showProductPrice(productName, productPrice = 0) {
//   const total = productPrice * 1.2
//   console.log(`${productName} - ${total}`);

// }
// showProductPrice("Monitor")

function showProductPrice(productName, productPrice) {
  const total = productPrice * 1.2

  return total
  console.log(`${productName} - ${total}`);
}

const result = showProductPrice("Phone", 500)
console.log(result);
