/*
Project: Mission Brief Extractor

Concepts practiced:
- Variables
- Console output
- arrays
- array slicing
- for..of loop


Date:
2026-08-09

time spent on the drill: 4 minutes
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