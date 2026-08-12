/*
Project: Bill Splitter

Purpose:
Split a bill with tip among a group of people and print a cost breakdown.

Concepts practiced:
- Variables
- Arithmetic operators
- Template literals
- Console output

Date:
2026-29-07

Time spent:
8-9 minutes
*/

let billPrice = 100
let tipPercentage = 15
let people = 4

let tipAmount = billPrice * (tipPercentage / 100)
let totalCost = billPrice + tipAmount
let costPerPerson = totalCost / people

console.log(`Bill price: $${billPrice}`)
console.log(`Tip amount: $${tipAmount}`)
console.log(`Total cost: $${totalCost}`)
console.log(`People in total: ${people}`)
console.log(`Cost per person: $${costPerPerson}`)