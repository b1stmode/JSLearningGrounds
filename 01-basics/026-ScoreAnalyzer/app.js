/*
Project: Score Analyzer

Purpose:
Chain filter, reduce, and map to filter, total, and reformat a list of scores.

Concepts practiced:
- Variables
- Arrays
- Array methods (filter, reduce, map)
- Arrow functions
- Template literals
- Console output

Date:
2026-08-10

Time spent:
5 minutes
*/

const scores = [42, 87, 63, 91, 74, 55]
let filtered = scores.filter(score => score >= 70)
let total = filtered.reduce((acc, score) => acc + score, 0)
let turnToStrings = filtered.map(score => score.toString() + " points")
console.log(`passing scores: ${filtered}`);
console.log(`total points: ${total}`);
console.log(`Formatted: ${turnToStrings}`);