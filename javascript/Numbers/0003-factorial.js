// Write a function named fact that gets num and returns the factorial of num.

// Examples,

// Factorial of 6 (6!)  ->  1 * 2 * 3 * 4 * 5 * 6 = 720
// Factorial of 3 (3!)  ->  1 * 2 * 3 = 6

function fact(num) {

    let finalNumber = 1

    for(let i = 1; i <= num; i++){

        finalNumber = finalNumber * i

    }
    return finalNumber
}