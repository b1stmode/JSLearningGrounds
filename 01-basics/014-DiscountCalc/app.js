/*
Project: Discount Calculator

Purpose:
Use a function with a return value to calculate a price after a discount.

Concepts practiced:
- Variables
- Arithmetic operators
- Functions
- Return statement
- Template literals
- Console output

Date:
2026-03-08

Time spent:
1 minute
*/

let calculateDiscount = function(price, discountPercentage){
    return price - (price * discountPercentage / 100)
}

let finalPrice = calculateDiscount(500, 20)
console.log(`The final price after discount is: $${finalPrice}`)
