// Write a function named mergeSort that gets two sorted lists as input, merges them into one sorted list, and returns it.

// For Example,

// Input:

// [1, 4, 6, 8, 14, 23]

// [2, 3, 5, 7, 11, 18, 19, 20]

// Expected Output:

// [1, 2, 3, 4, 5, 6, 7, 8, 11, 14, 18, 19, 20, 23]


function mergeSort(a1, a2) {
    
    let arr = []

    let i = 0
    let j = 0

    while(i < a1.length && j < a2.length) {
        if( a1[i] < a2[j]){
            arr.push(a1[i])
            i++
        } else {
            arr.push(a2[j])
            j++
        }
    }
    return arr.concat(a1.slice(i)).concat(a2.slice(j))

}
