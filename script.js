// This function removes duplicate numbers from an array and returns an array of unique numbers.
function removeDuplicates() {
  let numbers = [1, 3, 4, 9, 3, 1];
  let uniqueNumbers = [...new Set(numbers)]; // spreads Set into a new array
  return uniqueNumbers;
}

console.log(removeDuplicates()); // [1, 3, 4, 9]
