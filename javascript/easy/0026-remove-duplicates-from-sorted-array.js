function removeDuplicates(numbers) {
  let result = [];
  let found = false;

  for (let i = 0; i < numbers.length; i++) {
    found = false;
    for (let j = 0; j < result.length; j++) {
      if (result[j] === numbers[i]) {
        found = true;
      }
      
    }
    if (found === false) {
      result.push(numbers[i]);
    }
  }

  return result;
}

console.log(removeDuplicates([1, 2, 2, 3, 3, 3]));
// Expected: [1, 2, 3]
console.log(removeDuplicates([5, 5, 5, 5]));
// Expected: [5]
console.log(removeDuplicates([1, 2, 3]));
// Expected: [1, 2, 3]
console.log(removeDuplicates([]));
// Expected: []
console.log(removeDuplicates([4, 2, 4, 1, 2, 5]));
// Expected: [4, 2, 1, 5]
