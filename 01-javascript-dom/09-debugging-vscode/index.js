// === 1. Loop Bug (Off-by-One) ===
// let totalSaved = 0;

// for (let day = 1; day <= 5; day++) {
//   const dailyAmount = day * 10;
//   totalSaved += dailyAmount;
// }

// console.log(`Total saved for 5 days: ${totalSaved}`);

//=== 2. Function Bug(Step Into & Call Stack) ===
// function applyDiscount(price, discountPercent) {
//   const discount = price * (discountPercent / 100);
//   return price - discount;
// }

// function calculateCheckout(price, discountPercent) {
//   const discountedPrice = applyDiscount(price, discountPercent);
//   const priceWithVat = discountedPrice * 1.2;
//   return priceWithVat;
// }

// const total = calculateCheckout(100, 20);
// console.log(`Final checkout price: ${total}`);

//=== 3. Conditional Breakpoint(Loop 1..100) ===
for (let orderId = 1; orderId <= 100; orderId++) {
  const orderTotal = orderId * 5;
  console.log(`Processing order #${orderId}: ${orderTotal}`);
}