// Write a function named isPrime that gets an integer num and returns true if num is a prime number otherwise false.

function isPrime(num) {
    for(let i = 2; i < num - 1; i++) {
        if(num % i === 0) {
            return false
        } 
    }
    return true
}