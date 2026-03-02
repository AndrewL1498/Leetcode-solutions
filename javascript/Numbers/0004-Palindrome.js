// A palindrome number is a number that is the same from left to right or right to left.

// Examples: 12321, 5, 676.

// Write a function named isPalindrome that gets an integer and returns true if the integer is a palindrome otherwise false.

function isPalindrome(num) {
    const stringNum = num.toString();
    let reversedNum = ""
    for(let i = stringNum.length - 1; i >= 0; i--){
        reversedNum += stringNum[i]
    }

    if(stringNum === reversedNum){
        return true
    } else{
        return false
    }
    
}