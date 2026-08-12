/*
Project: Multiplication Table

Purpose:
Print a multiplication table for a number using both a for loop and a while loop.

Concepts practiced:
- Variables
- Arithmetic operators
- Template literals
- For loops
- While loops
- Console output

Date:
2026-30-07

Time spent:
5 minutes
*/
// variables
let number = 7

console.log(`Multiplication table for ${number}:`)
// for loop version:
console.log("=== For loop===")
for (let i = 1; i <=10; i++){
    let result = number * i
    console.log(`${number} x ${i} = ${result}`)
}

// while loop version:
console.log("=== While loop===")
let i = 1
while (i <= 10){
    let result = number * i
    console.log(`${number} x ${i} = ${result}`)
    i++
}