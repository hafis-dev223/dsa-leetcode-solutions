/**
 * @param {number[]} candies
 * @param {number} extraCandies
 * @return {boolean[]}
 */
var kidsWithCandies = function (candies, extraCandies) {
  let result = [];
  let maxCandies = 0;

  for (let i = 0; i < candies.length; i++) {
    if (candies[i] > maxCandies) {
      maxCandies = candies[i];
    }
  }
  candies.forEach((Hallo) => {
    if (Hallo + extraCandies >= maxCandies) {
      result.push(true);
    } else {
      result.push(false);
    }
  });
  return result;
};
