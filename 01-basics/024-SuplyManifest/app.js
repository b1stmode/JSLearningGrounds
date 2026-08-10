/*
Project: Supply Manifest

Concepts practiced:
- Variables
- Console output
- arrays
- array methods
- map() function
- filter() function
- concat() function


Date:
2026-08-10

time spent on the drill: 2 minutes
*/

const primary = ["Radio", "IFAK", "Water"]
const secondary = ["Map", "Compass", "Flashlight"]

let combined = primary.concat(secondary);
let filtered = combined.filter(item => item.length > 4)
let converted = filtered.map(item => item.toUpperCase())
console.log(converted)