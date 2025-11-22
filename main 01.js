
// დავალება 01 - რეკურსიული expo ფუნქცია + callback:

function expo(num, power, callback) {
  if (power === 0) return callback(1);   // ნებისმიერი რიცხვი 0-ე ხარისხში = 1

  function recurse(n, p) {
    if (p === 0) return 1;
    return n * recurse(n, p - 1);
  }

  const result = recurse(num, power);
  return callback(result);
}

// მაგალითი:
expo(5, 3, function (result) {
  console.log("Result:", result); // 125
});
