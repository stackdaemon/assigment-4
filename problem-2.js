function onlyCharacter(str) {
  // You have to write your code here
  if (typeof str !== "string") {
    return "Invalid";
  }
  const letters = str.replaceAll(" ", "");
  const result = letters.toUpperCase();
  return result;
}

