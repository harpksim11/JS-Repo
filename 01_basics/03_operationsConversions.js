//A. string Case
// let score = "33abc";

// console.log(score);
// console.log(typeof(score));

// let valueInNumber = Number(score);
// console.log(typeof(valueInNumber));  //string --> number, but the value is NaN (Not a Number)
// console.log(valueInNumber);

// //B. Null case
// let score1 = null;

// console.log(score1);
// console.log(typeof(score1));

// let valueInNumber1 = Number(score1);
// console.log(typeof(valueInNumber1));  //null --> number, but the value is 0 as nothing s there
// console.log(valueInNumber1);


// //C. undefined case
// let score2 = undefined;

// console.log(score2);
// console.log(typeof(score2));

// let valueInNumber2 = Number(score2);
// console.log(typeof(valueInNumber2));  //undefined --> number, but the value is NaN
// console.log(valueInNumber2);

// //D. boolean case
// let score3 = true;

// console.log(score3);
// console.log(typeof(score3));

// let valueInNumber3 = Number(score3);
// console.log(typeof(valueInNumber3));  //boolean --> number, but the value is 1 for true, 0 for false
// console.log(valueInNumber3);

// //E. string to number
// let name = "simmu";
// console.log(name);
// console.log(typeof(name));

// let StringInNumber = Number(name);
// console.log(typeof(StringInNumber));  // string --> number, but the value will be NaN
// console.log(StringInNumber);


// //E. number to boolean
// let isValidAge = 0;
// console.log(isValidAge);
// console.log(typeof(isValidAge));

// let NumtoBool = Boolean(isValidAge);
// console.log(typeof(NumtoBool));  // number --> boolean, but the value in true/false
// console.log(NumtoBool);

//F. number to string
let someNumber = 333;
console.log(someNumber);
console.log(typeof(someNumber));

let NumtoString = String(someNumber);
console.log(typeof(NumtoString));  // number --> string, but the value is Number in string
console.log(NumtoString);
