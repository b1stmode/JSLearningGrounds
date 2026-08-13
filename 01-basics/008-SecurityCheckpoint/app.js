/*
Project: Security Checkpoint

Concepts practiced:
- Variables
- Arithmetic operators
- Console output
- for loops
- continue statement


Date:
2026-31-07

time spent on the drill: 4 minutes
*/


for (let i = 0; i <= 20; i++){
    if(i % 4 ===0){
        continue
    }
    console.log(`Checking ID ${i}`)
}