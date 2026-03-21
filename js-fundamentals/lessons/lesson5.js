// Logical "AND"
console.log(true && true) // All values haves to be TRUE for expression to be TRUE
console.log(true && false) // If one value is FALSE, the expression is FALSE

// Logical "OR"
console.log(true || false) // Any value should be TRUE for expression to be TRUE

var ageIsMoreThanEighteen = true
var isUsCitizen = true

var eligibleForDriverLicense = ageIsMoreThanEighteen && isUsCitizen
console.log('This customer is eligible for driver license: ' + eligibleForDriverLicense)

// Logical "NOT"
console.log(!true) // If value is TRUE, the expression is FALSE