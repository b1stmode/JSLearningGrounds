/*
Project: Equipment Inspection

Concepts practiced:
- Variables
- Console output
- arrays
- array methods
- array slicing
- for..of loop


Date:
2026-08-09

time spent on the drill: 3 minutes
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