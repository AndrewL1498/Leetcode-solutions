// Write a function named rotate that gets an array of integers and returns the array rotated to the right.

function rotate(arr) {
 
    const slicedArray = arr.splice(arr.length -1)
    const concatinated = slicedArray.concat(arr)

    return concatinated

}