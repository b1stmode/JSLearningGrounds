/*
Project: Score Analyzer

Concepts practiced:
- Variables
- Console output
- arrays
- array methods
- filter() function
- reduce() function
- map() function


Date:
2026-08-10

time spent on the drill: 5 minutes
*/

const scores = [42, 87, 63, 91, 74, 55]
let filtered = scores.filter(score => score >= 70)
let total = filtered.reduce((acc, score) => acc + score, 0)
let turnToStrings = filtered.map(score => score.toString() + " points")
console.log(`passing scores: ${filtered}`);
console.log(`total points: ${total}`);
console.log(`Formatted: ${turnToStrings}`);