function checkEmailId(str) {
  str = str.toLowerCase();

  const atIndex = str.indexOf("@");
  if (atIndex === -1) return false;
  const dotIndex = str.indexOf(".", atIndex + 2);
  if (dotIndex === -1) return false;
  return atIndex < dotIndex;
}

const email = "user@example.com";
console.log(checkEmailId(email));

const invalidEmail = "user@example";
console.log(checkEmailId(invalidEmail));
