// Question 1:
// Declare a variable called username.

var username;


// Question 2:
// Declare a variable called myName & assign to it a string
// that represents your Full Name.

var myName = "Abdullah";


// Question 3:
// a) Declare a JS variable, titled message.
// b) Assign "Hello World" to variable message.
// c) Display the message in alert box.

var message = "Hello World";
alert(message);


// Question 4:
// Write a script to save student's bio data in JS variables
// and show the data in alert boxes.

var studentName = "Jhone Doe";
var age = "15 years old";
var course = "Certified Mobile Application Development";

alert(studentName);
alert(age);
alert(course);


// Question 5:
// Write a script to display the following alert using one JS variable.

var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP";
alert(pizza);


// Question 6:
// Declare a variable called email and assign to it a string
// that represents your Email Address.
// Show the following message in an alert box.

var email = "abdullah@example.com";
alert("My email address is " + email);


// Question 7:
// Declare a variable called book & give it the value
// "A smarter way to learn JavaScript".
// Display the following message in an alert box.

var book = "A smarter way to learn JavaScript";
alert("I am trying to learn from the Book " + book);


// Question 8:
// Write a script to display this in browser through JS.

document.write("Yah! I can write HTML content through JavaScript");


// Question 9:
// Store following string in a variable and show in alert
// and browser through JS.

var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";

alert(design);

document.write("<br><br>" + design);





// =======================================
// Chapter 3 - Variables For Numbers
// =======================================


// Question 1:
// Declare a variable called age & assign to it your age.
// Show your age in an alert box.

var age = 15;

alert(  "I am " + age + " years old");


// Question 2:
// Declare & initialize a variable to keep track of
// how many times a visitor has visited a web page.

var visitCount = 14;

alert("You have visited this site " + visitCount + " times");


// Question 3:
// Declare a variable called birthYear & assign to it
// your birth year. Show the following message
// in your browser.

var birthYear = 2007;

document.write( "<br><br>" + "My birth year is " + birthYear + "<br>");
document.write("Data type of my declared variable is number");


// Question 4:
// A visitor visits an online clothing store.
// Store visitor name, product title and quantity.
// Show the required message in browser.

var visitorName = "John Doe";
var productTitle = "T-shirt(s)";
var quantity = 5;

document.write("<br><br>" + visitorName + " ordered " + quantity + " " + productTitle + " on XYZ Clothing store");




// =======================================
// Chapter 4 - Variable Names: Legal & Illegal
// =======================================


// Question 1:
// Declare 3 variables in one statement.

var firstName, lastName, age;


// Question 2:
// Declare 5 legal & 5 illegal variable names.

// Legal Variable Names
var myName;
var user1;
var $price;
var _count;
var studentAge;


// Illegal Variable Names
// var 1name;
// var my-name;
// var user name;
// var @email;
// var var;


// Question 3:
// Display this in your browser.

// a) A heading stating "Rules for naming JS variables"

document.write("<h1>Rules for naming JS Variables</h1>");


// b) Variable names can only contain numbers, $, and _.
// For example: $my_1stVariable

document.write("Variable names can only contain numbers, $ and _. For example: $my_1stVariable<br>");


// c) Variables must begin with a letter, $ or _.
// For example: $name, _name or name

document.write("Variable names must begin with a letter, $ or _. For example: $name, _name or name<br>");


// d) Variable names are case sensitive.

document.write("Variable names are case sensitive<br>");


// e) Variable names should not be JS keywords.

document.write("Variable names should not be JS keywords");