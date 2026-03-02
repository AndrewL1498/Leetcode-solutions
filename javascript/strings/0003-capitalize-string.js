// Write a function named capitalize that gets a string (only lower case) and capitalizes it.

function capitalize(s) {
return s
.split(" ")
.map(word => word[0].toUpperCase() + word.slice(1))
.join(" ")
}