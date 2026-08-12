/*
Project: Temperature Converter

Purpose:
Convert a temperature between Celsius and Fahrenheit using basic arithmetic and print the results.

Concepts practiced:
- Variables
- Arithmetic operators
- Template literals
- Console output

Date:
2026-28-07

Time spent:
not recorded
*/

let celsius = 30
let fahrenheit = 100

let convertToCelsius = (fahrenheit - 32) * (5 / 9)
let convertToFahrenheit = celsius * (9 / 5) + 32

console.log(`${celsius} Celsius to Fahrenheit: ${convertToFahrenheit} Fahrenheit`)
console.log(`${fahrenheit} Fahrenheit to Celsius: ${convertToCelsius} Celsius`)
