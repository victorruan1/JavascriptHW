var names = ["James", "Brennie"];
names.push("Robert");
console.log(names);

if (names.length % 2 !== 0) {
  names.splice(Math.floor(names.length / 2), 1, "Calvin");
}
console.log(names);

names.shift();
console.log(names);

names.unshift("Rose", "Regal");
console.log(names);
