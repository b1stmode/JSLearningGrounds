/*
Project: Mission Report

Purpose:
Join an array into a string with join, then split it back into an array with split.

Concepts practiced:
- Variables
- Arrays
- Array methods (join)
- String methods (split)
- Template literals
- Console output

Date:
2026-08-10

Time spent:
2 minutes
*/

const missions = ["Recon", "Assault", "Extraction", "Escort"]

let joined = missions.join(" | ");
console.log(`Mission Report: ${joined}`);
let splited = joined.split(" | ");
console.log(splited);