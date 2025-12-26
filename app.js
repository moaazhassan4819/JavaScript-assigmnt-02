console.log("JS CONNECTED!");

// Question No 1. Write a program to take a number in a variable, do the
// required arithmetic to display the following result in your browser:

// var = 10;
// document.write("Result: <br> The Value of <b>a</b> is: " + a + "<br>");
// document.write("................................................................. <br>");

// document.write("The Value of <b>++a</b> is: " + ++a + "<br>");
// document.write("Now the Value of <b>a</b> is: " + a + "<br><br><br>");

// document.write("The Value of <b>a++</b> is: " + a++ + "<br>");
// document.write("Now the Value of <b>a</b> is: " + a+ "<br><br><br>");

// document.write("The Value of <b>--a</b> is: " + --a + "<br>");
// document.write("Now the Value of <b>a</b> is: " + a + "<br><br><br>");

// document.write("The Value of <b>a--</b> is: " + a-- + "<br>");
// document.write("Now the Value of <b>a</b> is: " + a + "<br><br><br>");

// ===========================================================================================================================================================

// Question No 2. What will be the output in variables a, b & result after execution of the following script:
// var a = 2, b = 1;
// var result = --a - --b + ++b + b--;

// var a = 2;
// var b = 1;
// Practice        1 -   0 +   1 + 1 = 3
// var  result = --a - --b + ++b + b--;
// document.write(result);

// Explain the output at each stage:
// --a;
// --a - --b;
// --a - --b + ++b;
// --a - --b + ++b + b--;

// document.write("a = 2; b = 1 " + "<br><br>")
// document.write("--a = " + --a + "<br>");
// document.write("a is: " + a + "<br><br>");

// document.write("--a - --b = " + (--a - --b) + "<br>");
// document.write("a is: " + a + "<br>" + "b is: " + b + "<br><br>");

// document.write("--a - --b + ++b = " + (--a - --b + ++b) + "<br>");
// document.write("a is: " + a + "<br>" + "b is: " + b + "<br><br>");

// document.write("--a - --b + ++b + b-- = " + (--a - --b + ++b + b--) + "<br>");
// document.write("a is: " + a + "<br>" + "b is: " + b + "<br><br>");

// ===========================================================================================================================================================

// Question No 3. Write a program that takes input a name from user & greet the user.

// var userName = prompt("Please! Enter Your Name:");
// alert("Welcome " + userName);

// ===========================================================================================================================================================

// Question No 4. Write a program to take input a number from user & display it’s multiplication table on your
// browser. If user does not enter a new number, multiplication table of 5 should be displayed by default

// var num = prompt("Please Enter a Number:");
// if (num === "" || num === null) {
//     num = 5;
// }
// document.write("<h2>Multiplication Table of " + num + "</h2>");

// for(let i = 1; i<=10; i++){
//     document.write(num + " X " + i + " = " + (num*i) + "<br>")
// }

// ===========================================================================================================================================================

//  Question No 5. Take a) Take three subjects name from user and store them in 3 different variables.
// var subject1 = prompt("Please! Enter Your First Subject Name: ");
// var subject2 = prompt("Please! Enter Your Second Subject Name: ");
// var subject3 = prompt("Please! Enter Your Third Subject Name: ");

// // b) Total marks for each subject is 100, store it in another variable.
// var totalMarks = 100;

// // c) Take obtained marks for first subject from user and stored it in different variable.
// var obtained_1subject_Marks = Number(prompt("Please! Enter Your " +subject1 + " Marks: "));

// // d) Take obtained marks for remaining 2 subjects from user and store them in variables.
// var obtained_2subject_Marks = Number(prompt("Please! Enter Your " +subject2 + " Marks: "));
// var obtained_3subject_Marks = Number(prompt("Please! Enter Your " +subject3 + " Marks: "));

// document.write("<h3>Subject &nbsp; T.Marks &nbsp; Obt.marks &nbsp; Percentage</h3> <br>");

// var percentage1 =(obtained_1subject_Marks / totalMarks) * 100 + "%";
// var percentage2 =(obtained_2subject_Marks / totalMarks) * 100 + "%";
// var percentage3 =(obtained_3subject_Marks / totalMarks) * 100 + "%";

// // e) Now calculate total marks and percentage and show the result in browser like this.(Hint: user table)
// var result1 = subject1 + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + totalMarks + "&nbsp;&nbsp;&nbsp;" + obtained_1subject_Marks + "&nbsp;&nbsp;&nbsp;" + percentage1;
// document.write(result1 + "<br>");

// var result2 = subject2 + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + totalMarks + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + obtained_2subject_Marks + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + percentage2;
// document.write(result2 + "<br>");

// var result3 = subject3 + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + totalMarks + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + obtained_3subject_Marks + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + percentage3;
// document.write(result3 + "<br>");

// var obtainedMarks = obtained_1subject_Marks + obtained_2subject_Marks + obtained_3subject_Marks;
// var totalPercentage = (obtainedMarks / (totalMarks*3)) * 100 

// document.write("<b>" + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + (totalMarks*3) + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + obtainedMarks + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + totalPercentage + "</b><br>");

// ===========================================================================================================================================================

// Question No: 01 Write a program to take “city” name as input from user. If user enters “Karachi”, welcome the user like this: “Welcome to city of lights”

// var city = prompt("Please! Enter City Name: ").toLowerCase();
// if (city === "karachi") {
//     alert("Welcome to city of lights");
// }else{
//     alert("Please Enter karachi Name:");
// }

// ===========================================================================================================================================================

// Question No: 2. Write a program to take “gender” as input from user. If the user is male, give the message: Good Morning Sir.
// If the user is female, give the message: Good Morning Ma’am.

//  var gender = prompt("Please! Enter your Gender: ").toLowerCase();
//  if (gender === "male") {
//     alert("Good Morning Sir");
// } else if(gender === "female"){
//     alert("Good Morning Ma’am");
//  }

// ===========================================================================================================================================================

// Quesytion 03. Write a program to take input color of road traffic signal from the user & show the message according to this table:
//  var signal = prompt("Please! Enter color of road traffic signal: ").toLowerCase();

// if (signal === "red") {
//     alert("Must Stop")
// } else if(signal === "yellow"){
//      alert("Ready to move");
// }else if(signal === "green"){
//      alert("Move now");
// }

// ===========================================================================================================================================================

// Quesytion 04. Write a program to take input remaining fuel in car (in litres) from user.
// If the current fuel is less than 0.25litres, show the message “Please refill the fuel in your car”

// var fuel = Number(prompt("Please! Check the remaing fuel"));
// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
// }else{    
//     alert("Fuel level is sufficient");
// }

// ===========================================================================================================================================================

// Quesytion 05 Run this script, & check whether alert message would be displayed or not. Record the outputs.
// a. 
// var a = 4;
// if (++a === 5){
// alert("given condition for variable a is true");
// }

// b.
//  var b = 82;
// if (b++ === 83){
// alert("given condition for variable b is true");
// }

// c.
// var c = 12;
// if (c++ === 13){
// alert("condition 1 is true");
// }
// if (c === 13){
// alert("condition 2 is true");
// }
// if (++c < 14){
// alert("condition 3 is true");
// }
// if(c === 14){
// alert("condition 4 is true");
// }
 
// d.
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost){
// alert("The cost equals");
// }

// e.
// if (true){
// alert("True");
// }
// if (false){
// alert("False");
// }

// f.
//  if("car" < "cat"){
// alert("car is smaller than cat");
// }

// ===========================================================================================================================================================

// Question No: 06. Write a program to take input the marks obtained in three subjects & total marks. 
// Compute & show the resulting percentage on your page.Take percentage & compute grade as per following table:

// var subject1 = Number(prompt("Please! Marks of Subject 1:"));
// var subject2 = Number(prompt("Please! Marks of Subject 2:"));
// var subject3 = Number(prompt("Please! Marks of Subject 3:"));

// var totalMarks = Number(prompt("Please! Enter Total Marks: "));

// var obtainedMarks = subject1 + subject2 + subject3;
// var percentage = (obtainedMarks / totalMarks) * 100;

// var grade, remarks;

// if(percentage >= 80){
//    grade = "A-one";
//    remarks = "Excellent";
// }else if(percentage >=70){
//    grade = "A";
//    remarks = "Good"
// }else if(percentage >=60){
//    grade = "B";
//    remarks = "You need To Inprove";
// }else if(percentage < 60) {
//    grade = "FAil";
//    remarks = "Sorry";
// }

// document.write("<h1>Marks Sheet</h1><br>");
// document.write("Total marks: " + totalMarks + "<br>");
// document.write("Marks obtained: " + obtainedMarks + "<br>");
// document.write("Percentage: " + percentage + "%" + "<br>");
// document.write("Grade: " + grade + "<br>");
// document.write("Remarks: " + remarks + "<br>");

// ===========================================================================================================================================================

// Question No 07. Store a secret number (ranging from 1 to 10) in a variable. Prompt user to guess the secret number.
// a. If user guesses the same number, show “Bingo! Correctanswer”.
// b. If the guessed number +1 is the secret number, show “Close enough to the correct answer”.

// let number = Number(prompt("Please! Guess the correct Number; Number range is 1 into 10:"));
// let num = 5;

// if(number === num){
// alert("Bingo! Correctanswer");    
// }else if(number === ++num || number === num -2){
//     alert("Close enough to the correct answer");    
// }else{
//     alert("Sorry Wrong Number");
// }

// ===========================================================================================================================================================

// Question No: 08. Write a program to check whether the given number is divisible by 3. Show the message to the user if the number is divisible by 3.
// var num = Number(prompt("Please Enter number:"));
// if(num / 3){
//     alert("Yes! This Number is divisible by 3.")
// }else{
//     alert("Sorry! This number is not divisible by 3.")
// }

// ===========================================================================================================================================================

// Question No 09.Write a program that checks whether the given input is an even number or an odd number.
// var num = Number(prompt("Please Enter number:"));
// if(num%2 === 0){
//     alert("Yes! This Number is Even.")
// }else{
//     alert("Sorry! This number is Odd.")
// }

// ===========================================================================================================================================================

//Question No:10. Write a program that takes temperature as input and shows a message based on following criteria
// a. T > 40 then “It is too hot outside.”
// b. T > 30 then “The Weather today is Normal.”
// c. T > 20 then “Today’s Weather is cool.”
// d. T > 10 then “OMG! Today’s weather is so Cool.

// var temp = Number(prompt("Please Enter Temperature:"));
// if(temp > 40){
//     alert("It is too hot outside")
// }else if(temp > 30){
//     alert("The Weather today is Normal")
// }else if(temp > 20){
//     alert("Today's Weather is cool")
// }else if(temp >=     10){
//     alert("OMG! Today’s weather is so Cool")
// }

// ===========================================================================================================================================================

// Question No: 11. Write a program to create a calculator for +,-,*, / & % using if statements. Take the following input:
// a. First number
// b. Second number
// c. Operation (+, -, *, /, %)
// Compute & show the calculated result to user.

// var num1 = Number(prompt("Please! Enter first number:"));
// var num2 = Number(prompt("Please! Enter second number:"));
// var operator = prompt("Please! Tell me, Actually What do you want? For Example: Add +, Subtract -, Multiplication *, Division / And Remainder %").toLowerCase();

// if(operator === "add" || operator === "+"){
//     alert(num1 + num2);
// }else if(operator === "subtract" || operator === "-"){
//     alert(num1 - num2);
// }else if(operator === "multiplication" || operator === "*"){
//     alert(num1 * num2);
// }else if(operator === "division" || operator === "/"){
//     alert(num1 / num2);
// }else if(operator === "remainder" || operator === "%"){
//     alert(num1 % num2);
// }

