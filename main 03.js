

//დავალება 03 - ასინქრონული ფუნქცია, რომელიც აკეთებს deep copy-ს

// ფუნქციამ უნდა გააკეთოს:

// ✔ resolve — თუ არგუმენტი ობიექტია
// ✔ reject — თუ არგუმენტი ობიექტი არ არის

function deepCopyAsync(obj) {
  return new Promise((resolve, reject) => {
    if (typeof obj !== "object" || obj === null) {
      return reject("Argument is not an object!");
    }

    // deep copy
    const copy = JSON.parse(JSON.stringify(obj));
    resolve(copy);
  });
}

// გამოყენება
const myObj = { a: 1, b: { c: 2 } };

deepCopyAsync(myObj)
  .then(copy => {
    console.log("Copied object:", copy);
  })
  .catch(err => {
    console.error("Error:", err);
  });
