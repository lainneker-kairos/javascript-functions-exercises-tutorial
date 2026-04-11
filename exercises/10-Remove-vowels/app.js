// Your code goes here
const rapid = (str) => {

  let result = "";
  
  let vowels = "aeiou";

   for (let i = 0; i < str.length; i++) {

    let char = str[i].toLowerCase();
        
    if (!vowels.includes(char)) {
      result += char.toUpperCase();
    }
  }
  
  return result;
};

// Work above this line; do not change code below
let str = "John";
console.log(rapid(str));
