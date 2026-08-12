/*
Project: Mission Brief Extractor

Purpose:
Extract a middle slice of an array with slice and Math.floor, then loop over it with for...of.

Concepts practiced:
- Variables
- Arrays
- Array slicing (slice)
- Math.floor()
- For...of loop
- Console output

Date:
2026-08-09

Time spent:
4 minutes
*/

const missions = [
    "Recon",
    "Assault",
    "Extraction",
    "Escort",
    "Sabotage"
]

let midMissions = missions.slice(Math.floor(missions.length/2-1), Math.floor(missions.length/2+2));
console.log(midMissions);

for (const mission of midMissions) {
    console.log(`Mission: ${mission}`);
}

let lastMissions = midMissions.slice(1);
console.log(lastMissions);