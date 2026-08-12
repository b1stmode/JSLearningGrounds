/*
Project: Bill Splitter V2

Purpose:
Extend the bill splitter with input validation and a tip-size classification using if / else if.

Concepts practiced:
- Variables
- Arithmetic operators
- Template literals
- If / else if statements
- Console output

Date:
2026-29-07

Time spent:
9 minutes
*/

let billPrice = 100
let tipPercentage = 10
let people = 4

let tipAmount = billPrice * (tipPercentage / 100)
let totalCost = billPrice + tipAmount
let costPerPerson = totalCost / people

if (people <= 0) {
    console.log("Invalid amount of people")
} else {
    console.log(`Bill price: $${billPrice}`)
    console.log(`Tip amount: $${tipAmount}`)
    console.log(`Total cost: $${totalCost}`)
    console.log(`People in total: ${people}`)
    console.log(`Cost per person: $${costPerPerson}`)

    console.log("Tip status:")
    if (tipPercentage < 0) {
        console.log("Invalid tip percentage")
    } else if (tipPercentage <= 5) {
        console.log("Cheap tip")
    }else if (tipPercentage <= 15) {
        console.log("Average tip")
    }else if (tipPercentage <= 25) {
        console.log("Generous tip")
    }else {
        console.log("Very generous tip")
    }
}


