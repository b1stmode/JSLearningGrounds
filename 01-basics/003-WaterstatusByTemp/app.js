/*
Project: Water Status by Temperature

Purpose:
Determine the state of water at a given temperature using if / else if and switch statements.

Concepts practiced:
- Variables
- Arithmetic operators
- Template literals
- Switch statement
- If / else if statements
- Console output

Date:
2026-28-07

Time spent:
not recorded

Notes:
Switch compares exact values.
It is not intended for checking numeric ranges.
Use if / else if for inequalities (<, >, <=, >=).
*/

let celsius = 0;
let waterState;

console.log(`${celsius} °C`)

if (celsius <= 0) {
    waterState = "It's freezing!"
}else if (celsius == 0){
    waterState = "It's frozen!"
}else if (celsius == 100) {
    waterState = "It's boiling!"
}else if (celsius >= 100) {
    waterState = "It's vaporized!"
} else {
    waterState = "It's liquid!"
}   

console.log("Water state:")

console.log(waterState)
