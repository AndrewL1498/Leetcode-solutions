// Write a function named remove that gets a string and an integer and returns the string without a letter in the index corresponding to the integer.

function remove(s, i) {
    let newString = ""
    const integer = i
    for (let i = 0; i < s.length; i++) {
        if(i !== integer) {
            newString += s[i]
        }
    }

    return newString;
}