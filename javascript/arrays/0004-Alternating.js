// Write a function named alternate that gets two arrays of integers and returns an array that is a combination of the arrays alternating.

function alternate(a1, a2) {
    let sortedArray = []
    let index = 0

    for(let i = 0; i <= a1.length -1; i++){

        index = i
        sortedArray.push(a1[index])
        sortedArray.push(a2[index])
    }
    return sortedArray
}