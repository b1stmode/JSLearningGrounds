/*
Project: Rectangle Printer V2

Purpose:
Print a rectangle of symbols using nested for loops instead of the string repeat() method.

Concepts practiced:
- Variables
- Arithmetic operators
- Nested for loops
- Console output

Date:
2026-08-01

Time spent:
3.5 minutes
*/

let Rows = 4
let columns = 6

let symbol = "*"

for (let i  = 1; i <= Rows; i++){
    for(let j = 1; j < columns; j++){
        symbol += "*"
    }
    console.log(symbol)
    symbol = "*"
}
