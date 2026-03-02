//Write a function named reverse that gets a string as input and returns the string reversed.

function reverse(s) {
    let string = ""

    for(let i = s.length - 1; i >= 0; i--) {
        string += s[i]
    }

    return string;
}