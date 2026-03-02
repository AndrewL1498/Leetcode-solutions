// Write a function named convert that gets a number and returns an array of integers representing this number.

function convert(n) {
    const numToString = n.toString();
    let array = []

    for(let i = 0; i <= numToString.length -1; i++) {
        array.push(numToString[i])
    }
    return array
}