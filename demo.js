// 🟢 Task 1 - Employee Login Eligibility

let employeeAge = prompt("Enter employee Age")
let ID = confirm("employee ID availability")
let attendance = prompt("employee attendance percentage")
if (employeeAge >= 18 && ID && attendance >= 75) {
    console.log("Access Granted")
}
else {
    console.log("Access Denied")
}

// 🟢 Task 2 - Student Grade System

let mark = prompt("enter your mark")
if (mark >= 90 && mark <= 100) {
    console.log("grade A+")
} else if (mark >= 80 && mark <= 89) {
    console.log("grade A")
} else if (mark >= 70 && mark <= 79) {
    console.log("grade B")
} else if (mark >= 60 && mark <= 69) {
    console.log("grade C")
}
else {
    console.log("fail")
}

// 🟢 Task 3 - ATM Withdrawal

let balance=prompt("enter your balance")
let withdraw=prompt("enter your withdraw")
if(balance>=withdraw && withdraw % 100 ===0){
balance=balance-withdraw
console.log("Transaction Successful")
console.log("Remaining Balance",balance)
}else{
    console.log("Transaction filde")
}

// 🟢 Task 4 - Food Ordering App

let Menu =Number(prompt("enter your food"))

switch (Menu) {
    case 1:
        console.log("You Ordered Pizza");
        break;
    case 2:
        console.log("You Ordered Burger");
        break;
    case 3:
        console.log("You Ordered Shawarma");
        break;
    case 4:
        console.log("You Ordered Biryani");
        break;
    case 5:
        console.log("You Ordered Juice");
        break;
    default:
        console.log("Invalid Choice");
}

// 🟢 Task 5 - E-Commerce Discount

let purchase = prompt("Enter Purchase Amount:")
let discount = 0;
let finalPrice;
if (purchase>= 5000) {
    discount = purchase * 20 / 100

}
else {
    discount = purchase * 10 / 100
}

finalPrice = purchase - discount

console.log("Original Price:", purchase)
console.log("Discount:", discount)
console.log("Final Price:", finalPrice)

// 🟢 Task 6 - Attendance Report

for (day= 1 ; day<=30;day++){
    console.log("Day",day,"Present")
}

// 🟢 Task 7 - Even Number Generator

for (let num=2;num<=100;num+=2){
    console.log(num)
}

// 🟢 Task 8 - Mobile Number Validation

let phone = prompt("enter your mobile number")
if (length === 10 &&
    phone.startsWith("6") ||
    phone.startsWith("7") ||
    phone.startsWith("8") ||
    phone.startsWith("9")) {
    console.log("Valid Mobile Number")
}
else {
    console.log("Invalid Mobile Number")
}

// 🟢 Task 9 - Shopping Cart

cart = [
    "Milk",
    "Bread",
    "Egg",
    "Rice",
    "Oil"
]
console.log(cart[0])
console.log(cart[cart.length-1])
console.log(cart.length)

// 🟢 Task 10 - Employee Database

let employee ={
    name: "John",
    salary:39000,
    department:"CS",
    experience:3
}
console.log("Employee Name:",employee.name)
console.log("department:",employee.department)
console.log("Experience:",employee.experience)

// 🟢 Task 11 - Company ID Generator

let neme=prompt("Enter Your Name")
console.log("Welcome",neme)
let id=prompt("enter your id")
console.log("Your Employee ID is :EMP"+id)
let Department=prompt("Enter Your Department")
console.log("Department :",Department)

// 🟢 Task 12 - User Registration

let username = prompt("enter your name");
let userage = prompt("enter your age");
let accept = confirm("Do you accept Terms?");
console.log(username)
console.log(userage)
console.log(accept)
let success=alert("Registered Successfully")
console.log("Registered Successfully")

// 🟢 Task 13 - Salary Increment Calculator

let salary = 35000
let increment = 15

let incrementAmount = (salary * increment) / 100
let newSalary = salary + incrementAmount

console.log("Old Salary:", salary)
console.log("Increment Amount:", incrementAmount)
console.log("New Salary:", newSalary)

// 🟢 Task 14 - Restaurant Bill Generator

let Burger = 150
let Pizza = 300
let Juice = 80
let subtotal = Burger + Pizza + Juice
let GST = (subtotal * 18) / 100
let Grand = subtotal + GST
console.log("Subtota:l", subtotal)
console.log("GST 18%:", GST)
console.log("Grand Total:",Grand)

// 🟢 Task 15 - Company Attendance Dashboard

let employees = [
    { name: "Rahul", status: "Present" },
    { name: "Arun", status: "Absent" },
    { name: "Kamal", status: "Present" },
    { name: "Priya", status: "Present" },
    { name: "Divya", status: "Absent" }
];
let presentCount = 0
let absentCount = 0
console.log("Present Employees:")
for (let i = 0; i < employees.length; i++){
    if(employees[i].status==="Present"){
        console.log(employees[i].name)
        presentCount++
}
}
    console.log("Absent Employees:")
for (let i = 0; i < employees.length; i++) {
    if (employees[i].status === "Absent") {
        console.log(employees[i].name)
        absentCount++
    }
}
console.log("Total Present:", presentCount)
console.log("Total Absent:", absentCount)

// ⭐ Mini Project (Team Assignment)
// Employee Management System (Console Version)
// Concepts Covered:
// Variables
// Arrays
// Objects
// if else
// switch
// Loops
// Operators
// Template Literals
// Features
// Add Employee
// View All Employees
// Search Employee by ID
// Calculate Salary with Bonus
// Check Experience Level
// Delete Employee
// Exit

let employees = [];
let choice = Number(prompt(
    `Employee Management System
1. Add Employee
2. View All Employees
3. Search Employee by ID
4. Calculate Salary with Bonus
5. Check Experience Level
6. Delete Employee
7. Exit
Enter your choice:`
));
switch (choice) {
    case 1:
        let id = Number(prompt("Enter Employee ID:"));
        let name = prompt("Enter Employee Name:");
        let salary = Number(prompt("Enter Salary:"));
        let experience = Number(prompt("Enter Experience:"));
        employees.push({
            id: id,
            name: name,
            salary: salary,
            experience: experience
        });
        console.log("Employee Added Successfully");
        console.log(employees);
        break;
    case 2:
        console.log(employees);
        break;
    case 3:
        let searchId = Number(prompt("Enter Employee ID to Search:"));
        let found = false;
        for (let i = 0; i < employees.length; i++) {
            if (employees[i].id === searchId) {
                console.log("ID:", employees[i].id);
                console.log("Name:", employees[i].name);
                console.log("Salary:", employees[i].salary);
                console.log("Experience:", employees[i].experience);
                found = true;
                break;
            }
        }
        if (!found) {
            console.log("Employee Not Found");
        }
        break;
    case 4:
        let bonusId = Number(prompt("Enter Employee ID:"));
        let bonusFound = false;
        for (let i = 0; i < employees.length; i++) {
            if (employees[i].id === bonusId) {
                let bonus = employees[i].salary * 10 / 100;
                let newSalary = employees[i].salary + bonus;
                console.log("Employee Name:", employees[i].name);
                console.log("Old Salary:", employees[i].salary);
                console.log("Bonus:", bonus);
                console.log("New Salary:", newSalary);
                bonusFound = true;
                break;
            }
        }
        if (!bonusFound) {
            console.log("Employee Not Found");
        }
        break;
    case 5:
        let expId = Number(prompt("Enter Employee ID:"));
        let expFound = false;
        for (let i = 0; i < employees.length; i++) {
            if (employees[i].id === expId) {
                if (employees[i].experience >= 5) {
                    console.log("Senior Employee");
                } else {
                    console.log("Junior Employee");
                }
                expFound = true;
                break;
            }
        }
        if (!expFound) {
            console.log("Employee Not Found");
        }
        break;
    case 6:
        let deleteId = Number(prompt("Enter Employee ID to Delete:"));
        let deleteFound = false;
        for (let i = 0; i < employees.length; i++) {
            if (employees[i].id === deleteId) {
                employees.splice(i, 1);
                console.log("Employee Deleted Successfully");
                deleteFound = true;
                break;
            }
        }
        if (!deleteFound) {
            console.log("Employee Not Found");
        }
        break;
    case 7:
        console.log("Thank You!");
        break;
    default:
        console.log("Invalid Choice");
}
