/*
Project: Operation Brief Generator

Purpose:
Use a function with parameters to print formatted mission briefs for multiple missions.

Concepts practiced:
- Variables
- Functions
- Function parameters
- Template literals
- Console output

Date:
2026-08-02

Time spent:
2.8 - 3 minutes
*/

let name = "Operation Thunderstrike"
let type = "Assault"
let location = "Abandoned Factory"
let status = "Ready"

function printMission(name, type, location, status){
    console.log("=== Operation Brief ===")
    console.log(`Mission: ${name}`)
    console.log(`Mission Type: ${type}`)
    console.log(`Mission Location: ${location}`)
    console.log(`Mission Status: ${status}`)
}

printMission(name, type, location, status)
printMission("Operation Night Owl", "Reconnaissance", "Compound Alpha", "In Progress")
printMission("Operation Silent Echo", "Stealth sabotage", "Enemy held train bridge", "Completed")

