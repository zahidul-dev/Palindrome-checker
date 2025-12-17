function palindrome(str) {

  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");

  const reversed = cleaned.split("").reverse().join("");

  return cleaned === reversed;
}


palindrome("eye");
palindrome("race car");
palindrome("not a palindrome");