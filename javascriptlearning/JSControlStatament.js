
// // //Exercise 1
// // let num = 5;
// // if(num == 0){
// //     console.log("The number is 'ZERO'")
// // }else if(num < 0 ){
// //     console.log("The number is 'Negative'")
// // }else{
// //     console.log("The number is 'Positive'")
// // }

// // //Exercise 2
// // let digit = 10;
// // for(i=1 ; i<=10; i++){
// //     console.log( digit*i)
// // }

// // //Exercise 3
// // for(i=1;i<=20;i++){
// //     if(i % 2 == 0 ){
// //         console.log(i)
// //     }
// // }

// // //exercise 4
// // let num1 = 1234;
// // let sum = 0;

// // do {
// //     let digit = num1 % 10;
// //     sum = sum + digit;
// //     num1 = (num1 - digit) / 10;
// // } while (num1 > 0);

// // console.log("Sum of digits:", sum);

// // exercise 5 : FizzBuzz
// for (let i = 1; i <= 50; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log("FizzBuzz");
//     } else if (i % 3 === 0) {
//         console.log("Fizz");
//     } else if (i % 5 === 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }
// }

// //exercise 6 : prime number
// let num = 17;
// let isPrime = true;

// if (num <= 1) {
//     isPrime = false;
// } else {
//     for (let i = 2; i < num; i++) {
//         if (num % i === 0) {
//             isPrime = false;
//             break;
//         }
//     }
// }

// if (isPrime) {
//     console.log(num + " is a prime number.");
// } else {
//     console.log(num + " is not a prime number.");
// }

// //star pattern
// for (let i = 1; i <= 4; i++) {
//     let row = "";
//     for (let j = 1; j <= i; j++) {
//         row += "*";
//     }
//     console.log(row);
// }

// //Largest of 3 numbers

// let a = 10;
// let b = 25;
// let c = 15;

// if (a >= b && a >= c) {
//     console.log("Largest number is: " + a);
// }
// else if (b >= a && b >= c) {
//     console.log("Largest number is: " + b);
// }
// else {
//     console.log("Largest number is: " + c);
// }


// ///palindrom 

// let str = "madam";

// let reverse = str.split("").reverse().join("");

// if (str === reverse) {
//     console.log("It is a Palindrome");
// }
// else {
//     console.log("It is not a Palindrome");
// }

// ////vowels and consonent checker

// let str = "Hello World";

// let vowels = 0;
// let consonants = 0;

// str = str.toLowerCase();

// for (let i = 0; i < str.length; i++) {
//     let ch = str[i];

//     if (ch >= 'a' && ch <= 'z') {
//         if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
//             vowels++;
//         }
//         else {
//             consonants++;
//         }
//     }
// }

// console.log("Vowels: " + vowels);
// console.log("Consonants: " + consonants);

// ////reverse number

// let num = 12345;
// let reverse = 0;

// while (num > 0) {
//     let digit = num % 10;
//     reverse = reverse * 10 + digit;
//     num = Math.floor(num / 10);
// }

// console.log("Reversed number: " + reverse);


// ////even and odd sum


// let evenSum = 0;
// let oddSum = 0;

// for (let i = 1; i <= 100; i++) {

//     if (i % 2 == 0) {
//         evenSum = evenSum + i;
//     }
//     else {
//         oddSum = oddSum + i;
//     }
// }

// console.log("Sum of Even Numbers: " + evenSum);
// console.log("Sum of Odd Numbers: " + oddSum);


// ////factorial using while loop

// let num = 5;
// let fact = 1;

// while (num > 0) {
//     fact = fact * num;
//     num--;
// }

// console.log("Factorial is: " + fact);


// ////avg of n numbers

// let n = 4;
// let sum = 0;

// let numbers = [10, 20, 30, 40];

// for (let i = 0; i < n; i++) {
//     sum = sum + numbers[i];
// }

// let average = sum / n;

// console.log("Sum: " + sum);
// console.log("Average: " + average);


// ////leap year checker

// let n = 4;
// let sum = 0;

// let numbers = [10, 20, 30, 40];

// for (let i = 0; i < n; i++) {
//     sum = sum + numbers[i];
// }

// let average = sum / n;

// console.log("Sum: " + sum);
// console.log("Average: " + average);


// ////find divisor of a number

// let num = 12;

// console.log("Divisors of " + num + ":");

// for (let i = 1; i <= num; i++) {
//     if (num % i == 0) {
//         console.log(i);
//     }
// }


// ///fibonacci sequeance

// let n = 6;

// let a = 0;
// let b = 1;

// console.log("Fibonacci Sequence:");

// for (let i = 1; i <= n; i++) {
//     console.log(a);

//     let c = a + b;
//     a = b;
//     b = c;
// }

// ////armstrong number

// let num = 153;
// let original = num;
// let sum = 0;

// let digits = String(num).length;

// while (num > 0) {
//     let digit = num % 10;
//     sum = sum + Math.pow(digit, digits);
//     num = Math.floor(num / 10);
// }

// if (sum == original) {
//     console.log("Armstrong Number");
// }
// else {
//     console.log("Not an Armstrong Number");
// }

////numberd pyramid

let n = 5;

for (let i = 1; i <= n; i++) {
    let row = "";

    // Print spaces
    for (let j = 1; j <= n - i; j++) {
        row = row + " ";
    }

    // Print increasing numbers
    for (let j = 1; j <= i; j++) {
        row = row + j;
    }

    // Print decreasing numbers
    for (let j = i - 1; j >= 1; j--) {
        row = row + j;
    }

    console.log(row);
}





