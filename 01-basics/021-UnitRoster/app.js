/*
Project: Unit Roster

Purpose:
Loop over an array with for...of and split it into groups using slice.

Concepts practiced:
- Variables
- Arrays
- Array slicing (slice)
- For...of loop
- Template literals
- Console output

Date:
2026-08-09

Time spent:
3-4 minutes
*/
const unitMemnbers = ["John", "Mike", "Radar", "Darius", "Sasha"];

for (const member of unitMemnbers) {
    console.log(`Member: ${member}`);
}

let alphaTeam = unitMemnbers.slice(0, 3);
console.log(`Alpha Team: ${alphaTeam}`);

let bravoTeam = unitMemnbers.slice(3);
console.log(`Bravo Team: ${bravoTeam}`);