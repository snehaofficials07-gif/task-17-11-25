// 1. Create a program to determine whether a given number is prime or not.


function isPrime(num) {
    if (num <= 1) {
        return false; 
    }

    for (let i = 2; i <= num - 1; i++) {
        if (num % i === 0) {
            return false; 
        }
    }

    return true; 
}

let numberr= 12;

if (isPrime(numberr)) {
    console.log(numberr + " is a Prime Number");
} else {
    console.log(numberr + " is NOT a Prime Number");
}


// 2. Implement a function to calculate the power of a number.


function power(base, powerr) {
    let result = 1;

    for (let i = 1; i <= exponent; i++) {
        result = result * base;
    }

    return result;
}

let base = 2;
let exponent = 3;

console.log(power(base, powerr )); 


// Write a program to calculate the sum of digits of a given number.

function sumOfDigits(num) {
    let sum = 0;

    while (num > 0) {
        let digit = num % 10;  
        sum = sum + digit;     
        num = Math.floor(num / 10); 
    }

    return sum;
}

let number = 456;
console.log("Sum of digits:", sumOfDigits(number));  
