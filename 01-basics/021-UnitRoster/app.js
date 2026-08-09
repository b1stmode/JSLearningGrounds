/*
Project: Unit Roster

Concepts practiced:
- Variables
- Console output
- arrays
- array slicing
- for..of loop


Date:
2026-08-09

time spent on the drill: 3-4 minutes
*/
const unitMemnbers = ["John", "Mike", "Radar", "Darius", "Sasha"];

for (const member of unitMemnbers) {
    console.log(`Member: ${member}`);
}

let alphaTeam = unitMemnbers.slice(0, 3);
console.log(`Alpha Team: ${alphaTeam}`);

let bravoTeam = unitMemnbers.slice(3);
console.log(`Bravo Team: ${bravoTeam}`);