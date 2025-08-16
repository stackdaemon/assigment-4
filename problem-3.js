// function bestTeam(player1, player2) {
//   // You have to write your code here
//   if (typeof player1 !== "object" || typeof player2 !== "object") {
//     return "Invalid";
//   }
//   const check = player1.cardR + player1.cardY + player1.foul;
//   const check2 = player2.cardR + player2.cardY + player2.foul;
//   if (check < check2) {
//     return player1.name;
//   } else if (check === check2) {
//     return "Tie";
//   } else {
//     return player2.name;
//   }
// }
// const result = bestTeam(
//      { name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
//      { name: "Argentina", foul: 7, cardY: 0, cardR: 0 }
// );
// console.log(result);


// const result2 = bestTeam(
//   { name: "Germany", foul: 12, cardY: 0, cardR: 0 },
//   { name: "Sweden", foul: 7, cardY: 4, cardR: 1 }
// );
// const result3 = bestTeam(
//   { name: "Germany", foul: 10, cardY: 1, cardR: 1 },
//   { name: "France", foul: 10, cardY: 2, cardR: 1 }
// );
// const result4 = bestTeam(
//   { name: "Germany", foul: 10, cardY: 1, cardR: 1 },
//   "France"
// );
// console.log(result2);
// console.log(result3);
// console.log(result4);


function bestTeam(player1, player2) {
  // You have to write your code here
  if (typeof player1 !== "object" || typeof player2 !== "object") {
    return "Invalid";
  }
  const breakingRuls1 = player1.cardR + player1.cardY + player1.foul;
  const breakingRuls2 = player2.cardR + player2.cardY + player2.foul;
  if (breakingRuls1 < breakingRuls2) {
    return player1.name;
  }
   else if (breakingRuls1 === breakingRuls2) {
    return "Tie";
  }
   else {
    return player2.name;
  }
}
