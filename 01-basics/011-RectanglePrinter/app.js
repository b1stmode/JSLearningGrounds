/*
Project: Rectangle Printer

Purpose:
Print a rectangle of repeated symbols using a for loop and the string repeat() method.

Concepts practiced:
- Variables
- Arithmetic operators
- For loops
- String repeat() method
- Console output

Date:
2026-08-01

Time spent:
3.5 minutes
*/

let Rows = 3
let columns = 6

let symbol = "*"

for (let i  = 1; i <= Rows; i++){
    console.log(symbol.repeat(columns))
}