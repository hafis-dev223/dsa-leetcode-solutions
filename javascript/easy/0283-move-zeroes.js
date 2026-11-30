function moveZeros(arr) {
  let counter = 0;
  let hasil = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      hasil.push(arr[i]);
    }
  }

  for (let j = 0; j < arr.length; j++) {
    if (arr[j] === 0) {
      hasil.push(arr[j]);
    }
  }
  return hasil;
}

console.log(moveZeros([0, 1, 0, 3, 12]));

console.log(moveZeros([1, 2, 3]));

console.log(moveZeros([0, 0, 1]));

console.log(moveZeros([0, 0, 0]));
