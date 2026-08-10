/*
Project: Mission Report

Concepts practiced:
- Variables
- Console output
- arrays
- array methods
- join() function
- split() function


Date:
2026-08-10

time spent on the drill: 2 minutes
*/

const missions = ["Recon", "Assault", "Extraction", "Escort"]

let joined = missions.join(" | ");
console.log(`Mission Report: ${joined}`);
let splited = joined.split(" | ");
console.log(splited);