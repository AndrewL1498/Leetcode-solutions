// Write a function named mulWord that gets a string s and an integer n and returns the string n times with space between each.

function mulWord(s, n) {
    let tripleWord = ""
   for(let i = 0; i < n; i++){
        tripleWord += s + " "
   }




   return tripleWord
}