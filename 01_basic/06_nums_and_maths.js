const score=400
//console.log(score);
const balance=new Number(100);
console.log(balance);
// node 06_nums_and_maths.js

//console.log(balance.toString().length)
//console.log(balance.toFixed(1))//umm this is usually used for currency or when we build e-commerce websites
const otherNumber=123.8966
//console.log(otherNumber.toPrecision(3))//this is used to round the number to a specific length
const hundreads=1000000
//console.log(hundreads.toLocaleString('en-IN'))//this is used to convert the number into a specific locale formats

//*****************************MATHS**************************************** */

// console.log(Math)
// console.log(Math.abs(-7.5))//this is used to get the absolute value of a number
// console.log(Math.round(7.5))//this is used to round the number to the nearest integer
// console.log(Math.floor(7.2))//this is used to round the number down to the nearest integer
// console.log(Math.ceil(7.2))//this is used to round the number up to the nearest integer
// console.log(Math.max(1, 2, 3, 4, 5))//this is used to get the maximum value from a list of numbers
// console.log(Math.min(1, 2, 3, 4, 5))//this is used to get the minimum value from a list of numbers

console.log(Math.random())//this is used to generate a random number between 0 and 1
console.log(Math.floor(Math.random()*10+1))//this is used to generate a random number between 1 and 10