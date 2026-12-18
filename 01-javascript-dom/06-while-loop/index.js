// let isConnected = false;
// let attempts = 1;
// const maxAttepts = 3;

// while (!isConnected) {
//   console.log(`Connecting... attempt:${attempts}`);

//   if (attempts === 2) {
//     isConnected = true
//     console.log("Connected!!!");
//   } else if (attempts === maxAttepts) {
//     console.log("Rate Limit reached!");
//     break
//   }

//   attempts++
// }

let count = 10

do {
  console.log(`Ran at least once! count: ${count}`)
} while (count < 5)
