// Write a function named min that gets an array of integers and returns the minimum number.

function min(arr) {
    arr.sort((a, b) => a - b)
    return arr[0]
}