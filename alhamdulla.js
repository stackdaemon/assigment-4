function totalFine(fare) {
  // You have to write your code here
  if (typeof fare !== "number") {
    return "Invalid";
  }
  if (fare > 0) {
    const total = fare + fare * (20 / 100) + 30;
    return total;
  } else {
    return "Invalid";
  }
}


function onlyCharacter(str) {
  // You have to write your code here
  if (typeof str !== "string") {
    return "Invalid";
  }
  const letters = str.replaceAll(" ", "");
  const result = letters.toUpperCase();
  return result;
}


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



function isSame(arr1, arr2) {
  // You have to write your code here
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return "Invalid";
  }

  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}

function resultReport(marks) {
  // You have to write your code here
  if (!Array.isArray(marks)) {
    return "Invalid";
  }

  let total = 0;
  let passed = 0;
  let faild = 0;
  for (let mark of marks) {
    total = total + mark;
    if (mark >= 40) {
      passed++;
    } else {
      faild++;
    }
  }

  let finalScore;
  if (marks.length === 0) {
    finalScore = 0;
  } else {
    finalScore = Math.round(total / marks.length);
  }
  return {
    finalScore: finalScore,
    pass: passed,
    fail: faild,
  };
}


