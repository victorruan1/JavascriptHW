function truncate(str, maxlength) {
  var strLength = str.length;
  if (maxlength > strLength) {
    return str.slice(0, strLength);
  } else {
    return str.slice(0, maxlength - 1) + "…";
  }
}

console.log(truncate("Hello, world!", 20));
console.log(truncate("longer than twenty characters", 29));
