/*
Project: Supply Manifest

Purpose:
Combine concat, filter, and map to build a new array from two source arrays.

Concepts practiced:
- Variables
- Arrays
- Array methods (concat, filter, map)
- Arrow functions
- Console output

Date:
2026-08-10

Time spent:
2 minutes
*/

const primary = ["Radio", "IFAK", "Water"]
const secondary = ["Map", "Compass", "Flashlight"]

let combined = primary.concat(secondary);
let filtered = combined.filter(item => item.length > 4)
let converted = filtered.map(item => item.toUpperCase())
console.log(converted)