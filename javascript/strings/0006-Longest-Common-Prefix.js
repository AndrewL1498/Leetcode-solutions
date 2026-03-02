// Write a function named longestCommonPrefix that gets an array of strings and returns the longest common prefix of all the strings in the array.

function longestCommonPrefix(a) {
    let storedCommonPrefix = ""
    let prefixBuild = "" //something
    let currentLetter = ""
    let wordToString = "" //"something"
    let stringToCompareTo = a[0].toString()

    for(let i = 1; i <= a.length -1; i++) {
        wordToString = a[i].toString();
        prefixBuild = ""

        // console.log("wordToString:", wordToString)

        for(let index = 0; index <= wordToString.length -1; index++) {

            currentLetter = wordToString[index]
            // console.log("currentLetter:", currentLetter)

            if(currentLetter === stringToCompareTo[index]) {
                prefixBuild += currentLetter
                // console.log("updated Stored Prefix;", prefixBuild)
            } else {
                storedCommonPrefix = prefixBuild
                // console.log("storedCommonPrefix:",storedCommonPrefix)
                break
            }

            // if(currentLetter !== stringToCompareTo[index]) {
            //     storedCommonPrefix = prefixBuild
            //     console.log("stored Prefix:", storedCommonPrefix)
            // }
        }
    }
    return storedCommonPrefix
}