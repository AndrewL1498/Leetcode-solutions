// Write a function named occurMax that gets an array of integers and returns the integer that occurs the most!

function occurMax(a) {
    let currentMaxCount = 0
    let numberWithMaxCount = 0
    let tempNumber = 0
    let currentIndexCount = 0

    for(let i = 0; i <= a.length -1; i++) {
        tempNumber = a[i]
        currentIndexCount = 0
        // console.log("temp number:", tempNumber)

        for(let index = 0; index <= a.length -1; index++){

            if( a[index] === tempNumber) {
                currentIndexCount++
            }

            // console.log("current Index count:", currentIndexCount)

            if(currentIndexCount > currentMaxCount) {
                currentMaxCount = currentIndexCount
                numberWithMaxCount = tempNumber
            }

        }

    }
    return numberWithMaxCount
}