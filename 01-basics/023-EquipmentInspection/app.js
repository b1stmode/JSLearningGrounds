/*
Project: Equipment Inspection

Purpose:
Combine slice, includes, indexOf, sort, and a for...of loop to inspect a list of gear.

Concepts practiced:
- Variables
- Arrays
- Array slicing (slice)
- Array methods (includes, indexOf, sort)
- For...of loop
- Template literals
- Console output

Date:
2026-08-09

Time spent:
3 minutes
*/

const equipment = [
    "Radio",
    "IFAK",
    "Water",
    "Map",
    "Flashlight",
    "Compass"
]

let mainGear = equipment.slice(0, 3);
for (const gear of mainGear) {
    console.log(`Checking gear: ${gear}`);
}
if(equipment.includes("Compass")){
    console.log("Compass packed.");
}else{
    console.log("Compass missing!");
}

let mapIndex = equipment.indexOf("Map");
console.log(`Maps order: ${mapIndex}`);

equipment.sort();
console.log(equipment);