
// const passed = scores.filter((score) => score >= 60 && score <= 90)
// console.log(passed);
// console.log(scores);


// const topWithBonus = scores.filter((score) => {
//   const withBonus = score + 10;
//   return withBonus <= 10
// })
// console.log(topWithBonus);


// const firstPassed = scores.findLast((score) => {
//   return score >= 900
// })
// console.log(firstPassed);



// const firstIndex = scores.findLastIndex((score) => score >= 600)
// console.log(firstIndex);

const scores = [45, 82, 95, 30, 100, 68]

const leaderBoard = scores
  .filter((score) => score >= 60)
  .map((score) => score + 5)
  .toSorted((a, b) => b - a)
console.log(leaderBoard);
console.log(scores);







