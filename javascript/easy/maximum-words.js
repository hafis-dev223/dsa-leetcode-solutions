/**
 * @param {string[]} sentences
 * @return {number}
 */
var mostWordsFound = function (sentences) {
  let totalKalimat = 0;
  let wordCount = 0;

  sentences.forEach((items) => {
    wordCount = items.split("").length;

    if (wordCount <= totalKalimat) {
      totalKalimat = wordCount + 1;
    }
  });
  return totalKalimat;
};
