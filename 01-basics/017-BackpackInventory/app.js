/*
Project: Backpack Inventory

Purpose:
Add and remove items from an array using push and pop, tracking its length along the way.

Concepts practiced:
- Variables
- Arrays
- Array methods (push, pop)
- Template literals
- Console output

Date:
2026-08-03

Time spent:
2 minutes
*/

console.log("Backpack Inventory")
let backpack = ["Water", "IFAK", "Map"]
console.log(`The backpack contains ${backpack.length} items.`)
console.log(backpack)
backpack.push("Spare Batteries")
backpack.push("Spare Amunition")
console.log("After adding items to the backpack:")
console.log(`The backpack now contains ${backpack.length} items.`)
console.log(backpack)
let removedFlashlight = backpack.pop("Spare Amunition")
console.log(`After removing ${removedFlashlight} from the backpack:`)
console.log(`The backpack now contains ${backpack.length} items.`)
console.log(backpack)