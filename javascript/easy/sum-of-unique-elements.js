/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfUnique = function (nums) {
  let frukuensi = {};
  let total = 0;

  nums.forEach((item) => {
    if (item in frukuensi) {
      frukuensi[item] += 1;
    } else {
      frukuensi[item] = 1;
    }
  });
  let keys = Object.keys(frukuensi);
  keys.forEach((angka) => {
    if (frukuensi[angka] === 1) {
      total += Number(angka);
    }
  });

  return total;
};
