/**
 * @param {number[]} nums
 * @return {number[]}
 */
var buildArray = function (nums) {
  let Ans = [];
  for (let i = 0; i < nums.length; i++) {
    let Mengubah = nums[nums[i]];
    Ans.push(Mengubah);
  }

  return Ans;
};
