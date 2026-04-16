// deepClone.js
// Task: Deep clone nested objects/arrays

function deepClone(obj) {
  // Return primitive values directly
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  // Create new array or object
  const copy = Array.isArray(obj) ? [] : {};

  // Loop and clone recursively
  for (let key in obj) {
    copy[key] = deepClone(obj[key]);
  }

  return copy;
}

// ------------------------------
// Example
// ------------------------------
const original = {
  name: "Prathamesh",
  details: { age: 24, skills: ["JS", "React"] }
};

const cloned = deepClone(original);

cloned.details.age = 30;

console.log("Original:", original.details.age); // 22
console.log("Cloned:", cloned.details.age);     // 30