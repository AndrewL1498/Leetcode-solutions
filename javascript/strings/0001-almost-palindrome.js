// A palindrome is a string that reads the same backward or forward.

// For example:

// "racecar", "mom", "madam" are all palindromes, while "father" isn't.


// An almost palindrome is a string that is either a palindrome, or can be turned into a palindrome by changing at most 1 character in it.


// For example:

// "racecar", "mom", "madam" are all almost palindromes because they are also palindromes.

// "racebar" is also an almost palindrome, because it can turn into a palindrome by changing the 'b' character to a 'c' character (or the opposite, changing the 'c' to 'b').

// "abcdcab" is not almost a palindrome, because in order to turn into a palindrome, it needs changing in at least 2 characters.

function isAlmostPalindrome(s) {
    let left = 0
    let right = s.length - 1
    let changes = 0

    while (left < right) {
        if (s[left] !== s[right]) {
            changes++
            if (changes > 1) return false
        }
        left++
        right--
    }
    return true
}