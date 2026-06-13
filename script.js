//  function myFunction () {
//             document.getElementById('first').innerHTML= 'text changed'

//         }

// anonymous 

// function greeting(){
//     console.log("Hello i am Here")
// }
// console.log("before");
// setTimeout(greeting,2000);
// console.log("after")

// console.log("before");
// setTimeout(function (){
//     console.log("Hello i am Here for you")
// },1000);
// console.log("after")

// const add = function(a,b){
//     return a+b;
// }
// console.log(add(4,6))

// array

let arr = [1, 2, 3, 4, 'pop', 'null',
    { channel: 'kg coding' }
]
// console.log(arr)
// console.log(arr[0])
// console.log(arr[1])
// console.log(arr[2])
// console.log(arr[3])
// console.log(arr[4])
// console.log(arr[5])
// console.log(arr[6])
for (let i = 0; i <= 6; i++) {
    console.log(arr[i])
}
console.log(arr[6].channel)

// arrow 

// function sum(a,b){
//     return a + b;
// }

let sum = (a,b)=>{
    return a + b;
}
let sum1 = (a,b)=> a + b;
let mul = a => a*a;
console.log(sum(4,5));
console.log(sum1(4,5));
console.log(mul(5));

fetchData(function(data){
 console.log('Recevied:', data)
});
 
fetchData()

// callback

function greeting(name){
    console.log(`Hello ${name}`)
}
function getUserInput(callback){
    var name = prompt("pleae enter your name:");
    callback(name)
}
getUserInput(greeting);

// callbackhell

function step1(callback){
    setTimeout(() => {
        console.log("Step 1");
        callback()
    }, 500);
};
function step2(callback){
    setTimeout(() => {
        console.log("Step 2");
        callback()
    }, 1000);
};
function step3(callback){
    setTimeout(() => {
        console.log("Step 3");
        callback()
    }, 1500);
};
function step4(callback){
    setTimeout(() => {
        console.log("Step 4");
        callback()
    }, 4000);
};
step1(()=>{
    step2(()=>{
        step3(()=>{
            step4(()=>{
                console.log("All steps are Completed")
            });
        });
    });
});

// fetch 

// fetch("https:www.google.com")
//     .then(res => res.text())
//     .then(data => console.log(data))

async function fetchData() {
    let res = await fetch("https:www.google.com")
    let data = res.text()
    console.log(data);
}
fetchData("https:www.google.com")

// console.log('This will be executed by node');
// console.log(4+5*6);
// console.error('just want to see what will be happen')
let radius = 4;
let pi = 3.14
let area = pi * radius * radius ;
console.log(area)
let perimater =2 * pi * radius ;
console.log(area)

// foreach

let numbers = [1,2,3,4,55,66,755]
numbers.forEach(function(number,i){
    console.log(number,i)
});

let foods = ['rice','bread','pizza','cofte']
foods.forEach(function(food,i){
    console.log(food,i)
});

// functions  

function greeting(){
    console.log('welcome to our app')
    console.log('thanks for using our app')
}
greeting();

function getPrimeNumber () {
    return 7 ;
}
let prime = getPrimeNumber();
console.log(prime)

function sum (first,second) {
    let add = first + second;
    return add;
}
let result = sum(21,9);
console.log(result);

// spread

const arr1 = [1,2,3,4];
const arr2 = [...arr1];
const arr3 = [...arr1,0,6,3];
console.log(arr1)
console.log(arr2)
console.log(arr2.length)
console.log(arr3)

const obj1 = {a:11,b:12};
const obj2 = {...obj1,c:13};
console.log(obj1)
console.log(obj2)

function sum (a,b,c){
    return a + b +c;
}
let numbers = [2,1,3];
console.log(sum(...numbers))

// rest

 // function parameters
function sum(...numbers){
    return numbers.reduce((acr,cur)=>acr+cur,0)
}
console.log(sum(1,2,3,4,5,6,7,8,9));
// Array Destructuring
// const [first, second, ...rest] = [1,2,3,4,5]
// console.log(rest)
//  Object destructuring
const {b, d, ...rest} = {a:9,b:8,c:7,d:6}
console.log(rest)

// reference

let student = {
    rolNo: 30,
    name: "waseem akram",
    subject: "Information Technology"
}
let num1 = 10;
let num2 = num1;
let student2 = student;
console.log(num2)
console.log(student2)
num1 = 15;
delete student.name
console.log(num2)
console.log(student2)

//   js

//variables
// variables is a container that store data in a
//memory that was used are changed
// let name = "waseem";
// let age = 22;
// console.log(name);
// console.log(age);
//var
//in old js var is used to declare something that was 
// updated and redeclared    
//  var city = "Karachi";
//  console.log(city);
//  var city = "lahore";
//   console.log(city);
// the problem of bugs are really exist in that type
//let
// in modern js ES6 let introduced to control bug 
// it  was updated but not redeclared      

// const
// in fully modern js const are used it was not updated or redeclared 
//   const name ="Waseem"
//   console.log(name)
//   name ="Shoaib" //error
//   console.log(name)
//you can change its contents (for objects or arrays).
//  const fruits = ['Apple','Mango'];
//  console.log(fruits);
//  fruits.push("Banana");
//  console.log(fruits);
//   const person = {name:"Ali"};
//   console.log(person);
//   person.name="Abuzar";
//    console.log(person);
// This period (between start of scope and declaration) is called the
// 🕳 Temporal Dead Zone (TDZ).



// 🔹 Function Hoisting
// Functions declared using the function keyword are fully hoisted.
// sayHello(); // ✅ Works
// function sayHello() {
//   console.log("Hello World");
// }



// Data Types
//  data types are used to store data in variable that that java script hold on it 
//  actually js is a dynamacally typed language 
//  in js type of data types javascript decleared automatically 
//  there is a two types of data types
//  1: primative data types (String,Boolean,Number,null,Text,BigInt,undefined)  ;
//  2: non-primative data types (functions,array , complex component);   



// operator
//  an operator is used on the value or variable, for Addition, assingment, comparision
//  1: arithmatic operator(+, - , /,**,etc);
// 2: assingment operator(to assing value) +=,-= etc
// 3: comparision operator(to compare value) ==,===,>=,<= etc;
// 4: logical operator(AND && , NOT!);
// 5: typeof operator(return the type of operator);
// 6: string operator(to add two or more string);
// +	Join strings	"Hello" + " World"	"Hello World"
//     += Add and assign	msg += "!"	msg = msg + "!"
// 🔸 Example:
// let first = "Waseem";
// let last = "Akram";
// console.log(first + " " + last); // Waseem Akram
// 7 : Ternary operator (condition ? value_if_true: value_if_false);
// 8: Bitwise operator 
// Operate on binary (bit-level) data.
// (Used rarely, mainly in performance or hardware-level coding.)

// Operator	Name	Example	Result
// &	AND	5 & 1	1
// `	`	OR	`5
// ^	XOR	5 ^ 1	4
// ~	NOT	~5	-6
// <<	Left shift	5 << 1	10
// >>	Right shift	5 >> 1	2


// 9. Spread and Rest Operators (ES6)
// Operator	Description	Example
// ...	Spread (expand arrays/objects)	[...arr1, ...arr2]
// ...	Rest (collect remaining values)	function sum(...nums)
// 🔸 Example:
// let nums = [1, 2, 3];
// let moreNums = [...nums, 4, 5]; // Spread

// function add(...numbers) {
//   return numbers.reduce((a, b) => a + b);
// }
// console.log(add(1, 2, 3)); // 6



// 10: Nullish Coalescing Operator (??)
// Returns the right-hand value if the left-hand side is null or undefined.
// let name = null;
// console.log(name ?? "Guest"); // Guest



// 11: Optional Chaining Operator (?.)
// Used to safely access deep object properties.
// let user = { profile: { name: "Ali" } };
// console.log(user?.profile?.name); // Ali
// console.log(user?.address?.city); // undefined (no error)


//Control flow
// in js a statement is executed in programm by default, js runs code line by line (top to bottom)
// but i can contol it using Condational Statement , Loops , switch statement
//1: Conditional Statements
// Conditional statements allow your program to make decisions — run code only if a condition is true.

// 🧱 Syntax of if statement:
// if (condition) {
// code to execute if condition is true
// }

// ✅ Example:
// let age = 18;

// if (age >= 18) {
//     console.log("You are eligible to vote.");
// }


// 🧠 Output:
// You are eligible to vote.
// 🧱 if...else statement:
// Used when you have two possible outcomes.
// let age = 16;
// if (age >= 18) {
//     console.log("You can vote.");
// } else {
//     console.log("You are too young to vote.");
// }


// 🧠 Output:
// You are too young to vote.
// 🧱 if...else if...else statement:
// Used when you have multiple conditions to check.
// let marks = 75;
// if (marks >= 80) {
//     console.log("Grade: A");
// } else if (marks >= 60) {
//     console.log("Grade: B");
// } else if (marks >= 40) {
//     console.log("Grade: C");
// } else {
//     console.log("Fail");
// }


// 🧠 Output:
// Grade: B
// 🧱 Nested if statement:
// You can place an if inside another if.
// let user = "admin";
// let password = "1234";
// if (user === "admin") {
//     if (password === "1234") {
//         console.log("Login successful!");
//     } else {
//         console.log("Wrong password.");
//     }
// } else {
//     console.log("Invalid user.");
// }


// 🧠 Output:
// Login successful!
// 🔁 3. Switch Statement
// 🔹 Purpose:
// When you have many possible values for one variable, switch is cleaner than multiple if...else if.
// 🧱 Syntax:
// switch(expression) {
//     case value1:
//         // code block
//         break;
//     case value2:
//         // code block
//         break;
//     default:
//         // code block
// }

// ⚙ Example:
// let day = 3;
// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Invalid day");
// }


// 🧠 Output:
// Wednesday

// let age = 18;
// if(age>18){
//       console.log("You are eligible for vote")
// } else if (age = 18){
//             console.log("You are eligible for CNIC card")
// }else {
//       console.log("you are not eligible for vote")
// }
// let marks=77;
// if(marks >=90){
//       console.log("grade:A")
// }else if(marks >=80 && marks <=89){
//       console.log("grade:B")
// }else if(marks >=70 && marks <=79){
//       console.log("grade:C")
// }else if(marks >=60 && marks <=69){
//       console.log("grade:D")
// }else{
//       console.log("grade:F ,Fail in that subject")
// }
//  let user = "admin";
// let password = "1234";
// if (user === "admin") {
//     if (password === "1234") {
//         console.log("Login successful!");
//     } else {
//         console.log("Wrong password.");
//     }
// } else {
//     console.log("Invalid user.");
// }


// What Are Loops?

// Loops are used to repeat a block of code multiple times — until a condition becomes false.
// They help you avoid writing the same code again and again.

// 🟢 Types of Loops in JavaScript
// Loop Type	Description
// for:-	Runs code a fixed number of times
// while:-	Runs while a condition is true
// do...while:-	Runs code at least once, then repeats while condition is true
// for...of:-	Loops through arrays or iterable objects
// for...in:-	Loops through object properties (keys)

//for loop
//  for(let i=0; i<=8; i++){
//     console.log("Number:", i)
//  }

//While loop
//  let a=0;
//  while(a<=10){
//     console.log("Number:",a);
//     a++;
//  }  

//do while loop
// let x=1;
// do{
//     console.log("X:",x);
//     x++;
// }while(x<=5);   

// for of
// let fruits = ['Banana','Apple','Mango','Orange'];
// for(let fruit of fruits){
//     console.log("Fruit:", fruit)
// }   
// let Sports = ['Circket','Basket Ball','Foot Ball'];
// for(let sport of Sports){
//     console.log("Sport:", sport)
// }

// for in
// let Student = {
//     userName: 'Waseem Akram',
//     Age: 20,
//     Reg: 9296,
//     CGPA: 3.0
// }  
// for(let name in Student){
//     console.log(Student[name])
// };

//Nested Loop
// for (i = 0; i <= 6; i++) {
//     for (j = 0; j <= 2; j++) {
//         console.log("i:",i, "j:",j)
//     }
// }  

//Loop Control Statement
// for(let i=0;i<=5; i++){
//     if(i===3)break
//     console.log(i)
// }

//continue_skip one iteration
// for(let i=0;i<=5; i++){
//     if(i===3)continue
//     console.log(i)
// }


// Looping Over Arrays with Methods (Modern Way)
// JavaScript also has built-in array looping methods:
// forEach() → loops through each item
// map() → creates a new array
// filter() → filters elements
// reduce() → combines elements
// let number = [1,2,3,4,5];
// number.forEach(num=> console.log((num)))
// let doubled=number.map(num=>num*1000);
// console.log(doubled);



// What is a Function?
// A function is a block of code that performs a specific task.
// We use functions to reuse code and organize logic.
// Think of it as a “machine” — you give it input → it does something → gives output.

// function greet(){
//     console.log("Hello Java Script")
// }
// greet()

// Function with Parameters
// Functions can take input values (parameters).

// function greetUser(name){
//     console.log("Hello , "+name+"!");
// }
// greetUser("Waseem")
// greetUser("Shoaib")
// greetUser("Shoail")

//  Function with Return Value
// Functions can return values using return.

// function add(a,b,c,d){
//     return a+b+c+d;
// }
// console.log(add(4,4,4,4));

// Function Expression
// You can also store a function inside a variable.
// const mult = function(a,b){
//     return a*b;
// }
// console.log(mult(6,5))

// Arrow Function (ES6 Feature)
// A shorter way to write functions.

// const greet =(name)=>{
//     return {name};
// }
// console.log(greet("Waseem"))

// const squere =num => num*num;
// console.log(squere(4))

// What are Arrays in JavaScript?
// An Array is a special variable that can hold multiple values in a single place.
// 👉 You can store numbers, strings, objects, or even functions inside an array.


//example
// let fruits = ['banana', 'apple', 'mango'];
// console.log(fruits)
// console.log(fruits[0])
// console.log(fruits[2])
// fruits[1] = "orange";
// console.log(fruits)
// console.log(fruits.length)
// fruits.push("Grapes");
// console.log(fruits);
// fruits.pop();
// console.log(fruits)
// fruits.unshift("Kiwi");
// console.log(fruits)
// fruits.shift();
// console.log(fruits)

//  Common Array Methods
// Method	Description	Example
// push()	Add to end	fruits.push("Grapes")
// pop()	Remove last item	fruits.pop()
// unshift()	Add to start	fruits.unshift("Kiwi")
// shift()	Remove first item	fruits.shift()
// indexOf()	Find item index	fruits.indexOf("Apple")
// includes()	Check if exists	fruits.includes("Mango")
// slice()	Copy part of array	fruits.slice(1,3)
// splice()	Add/remove items	fruits.splice(1,1,"Peach")
// join()	Convert to string	fruits.join(", ")

//looping through arrays
// for(let i=0; i<fruits.length;i++){
//     console.log(fruits[i]);
// }
// for(let fruit of fruits){
//     console.log(fruit)
// }
// fruits.forEach(item =>console.log(item))

//map array
// let number = [1,2,3,7,4,5];
// let saq =number.map(num=>num*num);
// console.log(saq)
// fiter
// let even = number.filter(num=>num%2==0);
// console.log(even);
// reduce
// let sum = number.reduce((acc,all)=>acc+all,0);
// console.log(sum);


// What are Objects in JavaScript?
// An Object stores data in key–value pairs.
// 👉 It represent

// let Student = {
//    userName:"Waseem",
//    Age:21,
//    isDeveloper:true
// };
// console.log(Student);
// console.log(Student.Age);
// console.log(Student["userName"])
// delete Student.Age;
// console.log(Student);
// Student.city="Jhang";
// console.log(Student)



// Arrow Function
// function print () {
//     console.log("hello arrow function")
// }
// print();
// const print = () => {
//       console.log("Hello word")
// }
// print()
// const sum = (a,b,c) => {
//     return a+b+c;
// }
// let result = sum(3,6,9);
// console.log(result);
// const mul = (a,b) =>a*b;
// let result = mul(3,4);
// console.log(result);

// templete literal
// const name1 = "Waseem";
// const name2 = "Shoaib";
// console.log("My name is = '" + name1 + "' My brother name is = '" + name2 + "'");
// console.log('My name is = "' + name1 + '" My brother name is = "' + name2 + '"');
// console.log(`My name is = "${name1}" and my brother name is = "${name2}"`);

// Ternary operator
// let age = 19;
// if(age>=18){
//     console.log("You can drive");
// }else{
//     console.log("you can't drive");
// }

// (age >= 18) ? console.log("You can drive") : console.log("you can't drive");

// objects
//create object
// const person = {
//     Name: "Abuzar",
//     age: 22,
//     addres: "Jhang",
//     education: "BS"
// }
// console.log(person);
// console.log(person.name , person.addres);
//destructuring
// const {Name,age,addres} = person;
// console.log(Name,addres,age);
//spread operator
// const person2 = { ...person, Name: "Tariq", addres: "multan" };
// console.log(person2)

// const arr1 = [20,30,40,50];
// console.log(arr1);
// const arr2 = [...arr1,60,70];
// console.log(arr2);

// Three array methods
// map()
// const arr1 = [20,30,40,50];
// const result = arr1.map((n)=>{
//     return n-10;
// });
// console.log(result)

//filter()
// const arr1 = [20,30,40,50]
// const result = arr1.filter((n)=>n>30);
// console.log(result);
// const categary = ['mobiles','smartwatch','airbirds','laptops'];
// let result = categary.filter((cat)=>cat !== 'mobiles');
// console.log(result);

// const mobiles = [
//     { mobileName: 'samsung f2', price: '10000' },
//     { mobileName: 'sony xperia', price: '80000' },
//     { mobileName: 'onePlus', price: '35000' },
//     { mobileName: 'iPhone', price: '100000' },
//     { mobileName: 'poco', price: '25000' },
//     { mobileName: 'redmi', price: '15000' }
// ]
// const result = mobiles.filter((p)=>p.price >'25000');
// console.log(result)

//reduce()
// const number = [1,2,3,4,5]
// let result = number.reduce((num1,num2)=>{
//     return num1 + num2;
// });
// console.log(result);

// async await
// const fetchData = async () => {
//     const api = await fetch('https://jsonplaceholder.typicode.com/posts');
//     const data = await api.json();
//     console.log(data);
// }
// fetchData();

var createHelloWorld = function() {
    return function(...args) {
        return "Hello World";
    };
};

// loop

let counter = 0;
while(counter < 10) {
    console.log(`${counter + 1}`)
    counter = counter + 1;
}
console.log('out of the loop')

for (let c = 0; c < 111; c++) {
    console.log(`${c + 1}`)
}

// practise

function outer() {
  let count = 0;

  return function inner() {
    count++;
    console.log(count);
  };
}

const counter = outer();

counter(); // 1
counter(); // 2

// promises

function step1(){
    return new Promise((resolve)=>{
        setTimeout(() => {
            console.log('Step1')
            resolve()
        }, 1000);
    });
};
function step2(){
    return new Promise((resolve)=>{
        setTimeout(() => {
            console.log('Step2')
            resolve()
        }, 1000);
    });
};
function step3(){
    return new Promise((resolve)=>{
        setTimeout(() => {
            console.log('Step3')
            resolve()
        }, 1000);
    });
};

step1()
.then(()=>step2())
.then(()=>step3())
.then(()=>{
    console.log("All steps ate completed")
});

