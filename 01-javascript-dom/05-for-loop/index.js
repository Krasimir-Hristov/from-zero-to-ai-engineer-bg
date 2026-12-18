// console.log("Product: 1")
// console.log("Product: 2")
// console.log("Product: 3")
// console.log("Product: 4")
// console.log("Product: 5")
// console.log("Product: 6")
// console.log("Product: 7")
// console.log("Product: 8")
// console.log("Product: 9")
// console.log("Product: 10")

// const totalProducts = 100

// for (let i = 1; i <= totalProducts; i++) {
//   console.log("Product", i)
// }

// for (let i = 1; i <= 5; i++) {
//   if (i === 3) {
//     console.log(`Skipping cancelled order # ${i}`)
//     continue
//   }
//   console.log(`Orders ${i}`)
// }

for (let i = 1; i <= 100; i++) {
  console.log(`Cheking room #${i}`)

  if (i === 50) {
    console.log("Found! Stopping loop.")
    break
  }
}

