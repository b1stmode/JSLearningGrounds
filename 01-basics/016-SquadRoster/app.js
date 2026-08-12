/*
Project: Squad Roster

Purpose:
Create an array of names, read and update elements by index, and print the first and last members.

Concepts practiced:
- Variables
- Arithmetic operators
- Arrays
- Array indexing
- Template literals
- Console output

Date:
2026-03-08

Time spent:
3-4 minutes
*/
let squad = ["John", "Mike", "Radar", "Darius", "Sasha"] 
let firstMember = squad[0]
let lastMember = squad[squad.length - 1]
console.log(`team of ${squad.length} members`)
console.log(squad) 
console.log(`The first member of the squad is: ${firstMember}`)
console.log(`The last member of the squad is: ${lastMember}`)
squad[2] = "Rico" 
console.log(`The new squad is:`)
console.log(squad)

