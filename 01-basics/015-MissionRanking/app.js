/*
Project: Mission Ranking

Purpose:
Use a function with if / else if branches to rank a mission score into a category.

Concepts practiced:
- Variables
- Comparison operators
- Functions
- Return statement
- If / else if statements
- Template literals
- Console output

Date:
2026-08-03

Time spent:
2.9 minutes
*/

let getMissionRating = function(score){
    if(score <= 100 && score >= 90){
        return "Excellent"
    }else if(score < 90 && score >= 75){
        return "Good"
    }else if(score < 75 && score > 50){
        return "Needs Improvement"
    }else {
        return "Failed"
    }
}

let missionRating = getMissionRating(50)
console.log(`Mission rating: ${missionRating}`)