/**
 * @param {string[][]} items
 * @param {string} ruleKey
 * @param {string} ruleValue
 * @return {number}
 */
var countMatches = function (items, ruleKey, ruleValue) {
  let menyimpanIndeks = 0;
  const hasilPeriksa = items.filter((barang) => {
    if (ruleKey === "type") {
      menyimpanIndeks = 0;
    } else if (ruleKey === "color") {
      menyimpanIndeks = 1;
    } else if (ruleKey === "name") {
      menyimpanIndeks = 2;
    }

    return barang[menyimpanIndeks] === ruleValue;
  });
  return hasilPeriksa.length;
};
