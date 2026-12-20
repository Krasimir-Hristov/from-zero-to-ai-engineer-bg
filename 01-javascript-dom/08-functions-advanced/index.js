// function addDeclaration(a, b) {
//   return a + b
// }

// const addExpression = function (a, b) {
//   return a + b
// }

// const addAarrow = (a, b) => {
//   return a + b
// }

// const addShort = (a, b) => a + b

// console.log(addDeclaration(5, 3), addExpression(5, 3), addAarrow(5, 3), addShort(5, 3));

// sayHi()

// function sayHi() {
//   console.log("Hi!");

// }


// sayBye() X
// const sayBye = () => console.log("Bye!!");
// sayBye()

// const addVat = (price) => price * 1.2
// const addShipping = (price) => price + 10

// const calculateCheckout = (price) => {
//   const withVat = addVat(price)
//   return addShipping(withVat)
// }

// const finalPrice = calculateCheckout(100)
// console.log(`Final Price: ${finalPrice}`);

// const sendEmail = (orderId) => console.log(`Email sent for order #${orderId}`);
// const sendNotification = (orderId) => console.log(`Notification sent for order #${orderId}`);

// const processOrder = (orderId, onComplete) => {
//   console.log(`Processing order #${orderId}...`);
//   onComplete(orderId)
// }

// processOrder(101, sendEmail)
// processOrder(102, sendNotification)

let totalScore = 0

const addScoreImpure = (points) => {
  totalScore = totalScore + points
  return totalScore
}

console.log(`Impure: ${addScoreImpure(10)}, then: ${addScoreImpure(10)}`);

const addScorePure = (currentScore, points) => currentScore + points
console.log(`Pure: ${addScorePure(0, 10)} then: ${addScorePure(0, 10)}`);





