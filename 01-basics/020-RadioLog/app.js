/*
Project: Radio Log

Purpose:
Find the first and last occurrence of a repeated value in an array using indexOf and lastIndexOf.

Concepts practiced:
- Variables
- Arrays
- Array methods (indexOf, lastIndexOf, includes)
- If / else statements
- Template literals
- Console output

Date:
2026-08-04

Time spent:
3 minutes
*/

let radioLog = ["Alpha", "Bravo", "Alpha", "Charlie", "Bravo", "Alpha"]
console.log(radioLog)
let firstAlphaIndex = radioLog.indexOf("Alpha")
let lastAlphaIndex = radioLog.lastIndexOf("Alpha")
console.log(`The first Alpha is at index ${firstAlphaIndex}.`)
console.log(`The last Alpha is at index ${lastAlphaIndex}.`)
if (radioLog.includes("Delta")){
    return console.log("The radio log contains a Delta.")
}else{
    return console.log("The radio log does not contain a Delta.")
}