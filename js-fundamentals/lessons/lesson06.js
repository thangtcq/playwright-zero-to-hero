// Conditional statements

// if (condition) {
//     // execute some code here
// } else {
//     // execute some code here
// }

// If hour between 6 and 12, print "Good morning"
// If hour between 12 and 18, print "Good afternoon"
// Otherwise, print "Good evening"

var hour = 5

if (hour >= 6 && hour < 12) {
    console.log("Good morning")
} else if (hour >= 12 && hour < 18) {
    console.log("Good afternoon")
} else {
    console.log("Good evening")
}


var ageIsMoreThanEighteen = true
var isUsCitizen = true

if (ageIsMoreThanEighteen && isUsCitizen) {
    console.log("This customer is eligible for driver license")
} else {
    console.log("This customer is not eligible for driver license")
}