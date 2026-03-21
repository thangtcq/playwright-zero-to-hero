var customerFirstName: string = "John"
var customerLastName: string = "Smith"
var customerAge: number = 25
// var customerAge: number = "25" // This will cause an error

// customerFirstName = 100 // This will cause an error

type Customer = { firstName: string, lastName: string, active: boolean }

var firstCustomer: Customer = {
    firstName: "Mary",
    lastName: "Jonhs",
    active: true,
    // occupation: "Software Engineer" // This will cause an error
}