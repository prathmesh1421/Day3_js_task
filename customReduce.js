// nestedReduce.js
// Task: Flatten deeply nested arrays

Array.prototype.deepReduce = function (cb, initial) {
  let acc = initial;

  const process = (arr) => {
    for (let item of arr) {
      if (Array.isArray(item)) {
        process(item); // recursive call
      } else {
        acc = acc !== undefined ? cb(acc, item) : item;
      }
    }
  };

  process(this);
  return acc;
};

// ------------------------------
// Example
// ------------------------------
const nested = [1, [2, [3, 4]], 5];

const sum = nested.deepReduce((a, b) => a + b, 0);

console.log("Sum:", sum); // 15