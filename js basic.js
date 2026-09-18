


// 1. Print Hello World
console.log("1. Hello, World!");


// 2. Add Two Numbers
let a = 10;
let b = 20;

let sum = a + b;
console.log("2. Sum =", sum);


// 3. Check Even or Odd
let num = 7;

if (num % 2 === 0) {
    console.log("3. Even");
} else {
    console.log("3. Odd");
}


// 4. Find Largest of Two Numbers
a = 15;
b = 25;

if (a > b) {
    console.log("4. Largest =", a);
} else {
    console.log("4. Largest =", b);
}


// 5. Swap Two Numbers
a = 5;
b = 10;

let temp = a;
a = b;
b = temp;

console.log("5. After swapping:");
console.log("a =", a);
console.log("b =", b);


// 6. Factorial of a Number
num = 5;
let factorial = 1;

for (let i = 1; i <= num; i++) {
    factorial = factorial * i;
}

console.log("6. Factorial =", factorial);


// 7. Multiplication Table
num = 5;

console.log("7. Multiplication Table:");

for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}


// 8. Reverse a String
let str = "JavaScript";

let reversed = str.split("").reverse().join("");

console.log("8. Reversed String =", reversed);


// 9. Check Prime Number
num = 13;
let isPrime = true;

if (num <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
}

if (isPrime) {
    console.log("9. Prime Number");
} else {
    console.log("9. Not a Prime Number");
}


// 10. Fibonacci Series
let n = 10;
let first = 0;
let second = 1;

console.log("10. Fibonacci Series:");

console.log(first);
console.log(second);

for (let i = 3; i <= n; i++) {
    let next = first + second;

    console.log(next);

    first = second;
    second = next;
}


// 11. Sum of Array Elements
let numbers = [10, 20, 30, 40];
sum = 0;

for (let value of numbers) {
    sum = sum + value;
}

console.log("11. Array Sum =", sum);


// 12. Find Largest Number in Array
numbers = [5, 12, 8, 20, 3];

let largest = numbers[0];

for (let value of numbers) {
    if (value > largest) {
        largest = value;
    }
}

console.log("12. Largest Number =", largest);


// 13. Count Vowels
str = "JavaScript";
let count = 0;

for (let char of str.toLowerCase()) {
    if ("aeiou".includes(char)) {
        count++;
    }
}

console.log("13. Number of Vowels =", count);


// 14. Check Palindrome
str = "madam";

if (str === str.split("").reverse().join("")) {
    console.log("14. Palindrome");
} else {
    console.log("14. Not a Palindrome");
}


// 15. Simple Calculator
a = 10;
b = 5;

let operator = "+";

switch (operator) {

    case "+":
        console.log("15. Calculator =", a + b);
        break;

    case "-":
        console.log("15. Calculator =", a - b);
        break;

    case "*":
        console.log("15. Calculator =", a * b);
        break;

    case "/":
        console.log("15. Calculator =", a / b);
        break;

    default:
        console.log("15. Invalid Operator");
}