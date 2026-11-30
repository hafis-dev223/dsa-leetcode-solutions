function containsDuplicate(nums) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) {
        return true;
      }
    }
  }
  return false;
}
console.log(containsDuplicate([1, 2, 3, 1]));
// true

console.log(containsDuplicate([1, 2, 3, 4]));
// false

console.log(containsDuplicate([1, 1, 1, 3, 3, 4]));
// true

//ni code kena bruteforce jir di leetcide gara gara O(n2)
