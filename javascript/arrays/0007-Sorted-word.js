// Write a function named sort that gets a word (string) and returns the word with it's letters sorted alphabetically.

function sort(s) {
    array = []
    for(let i = 0; i <= s.length -1; i++) {
        array.push(s[i])
    }

    const sortedString = array.sort().join("")

    return sortedString
}