/**
 * @param {number[][]} accounts
 * @return {number}
 */
var maximumWealth = function (accounts) {
  let total = 0;
  let maxWealth = 0;

  for (let i = 0; i < accounts.length; i++) {
    total = 0;
    for (let j = 0; j < accounts[i].length; j++) {
      total = total + accounts[i][j];
    }
    if (total > maxWealth) {
      maxWealth = total;
    }
  }
  return maxWealth;
};
