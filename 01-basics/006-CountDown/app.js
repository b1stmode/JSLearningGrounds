/*
Project: Count Down

Purpose:
Print a countdown from 10 to 0 using both a for loop and a while loop.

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
4 minutes
*/

// for loop version:
console.log("===For loop===")
for (let i = 10; i >= 0; i--){
    console.log(`${i}...`)
} 
console.log("GO!")

// while loop version:
console.log("===While loop===")
let i = 10
while (i >= 0){
    console.log(`${i}...`)
    i--
}
console.log("GO!")