/*
Project: Inventory Search

Purpose:
Search an array for items using includes and indexOf, branching on the result with if / else.

Concepts practiced:
- Variables
- Arrays
- Array methods (includes, indexOf)
- If / else statements
- Template literals
- Console output

Date:
2026-08-04

Time spent:
3 minutes
*/

let Inventory = ["Water", "IFAK", "Map", "Radio", "Knife"]
console.log(Inventory)
let radio = Inventory.includes("Radio")
console.log(`Is there a radio in the inventory? ${radio}`)
let knifeIndex = Inventory.indexOf("Knife")
if (Inventory.includes("Notebook")){
    console.log("The inventory contains a notebook.")
}else{
    console.log("The inventory does not contain a notebook.")
}
console.log(Inventory)