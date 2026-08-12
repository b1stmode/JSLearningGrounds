/*
Project: Security Checkpoint

Purpose:
Loop through a range of IDs and skip every fourth one using continue.

Concepts practiced:
- Variables
- Arithmetic operators
- Template literals
- For loops
- Continue statement
- Console output

Date:
2026-31-07

Time spent:
not recorded
*/
// variables 


for (let i = 0; i <= 20; i++){
    if(i % 4 ===0){
        continue
    }
    console.log(`Checking ID ${i}`)
}