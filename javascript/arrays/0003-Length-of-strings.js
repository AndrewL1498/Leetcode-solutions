// Write a function named lens that gets an array of strings and returns an array of integers, where each element is the length of the string corresponding to the same index in the input array.

function lens(arr) {
    let numbers = []

    let string = ""


    for(let i = 0; i <= arr.length - 1; i++) {
        string += arr[i]

    numbers.push(string.length)

    string = ""

    }
    return numbers
}
