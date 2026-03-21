// Objects
var customer = {
    firstName: "John",
    lastName: "Smith",
    cars: ["Volvo", "Toyota", "Tesla"]
}
console.log(customer)
console.log(customer.firstName)

// Dot notation
customer.firstName = "Mike"
// Bracket notation
customer["lastName"] = "Silver"
console.log(customer)
console.log(`${customer.firstName} ${customer.lastName}`)

// Arrays
var cars = ["Volvo", "Toyota", "Tesla"]
console.log(cars[0])
console.log(cars[1])
console.log(cars[2])
cars[1] = "BMW"
console.log(cars)
console.log(cars[1])
console.log(customer.cars[0])