//=====================================>Math Expressions<=====================================================\\

// Question No 1. Write a program to take a number in a variable, do the
// required arithmetic to display the following result in your browser:

var a = 10;
document.write("Result: <br> The Value of <b>a</b> is: " + a + "<br>");
document.write("................................................................. <br>");

document.write("The Value of <b>++a</b> is: " + ++a + "<br>");
document.write("Now the Value of <b>a</b> is: " + a + "<br><br><br>");

document.write("The Value of <b>a++</b> is: " + a++ + "<br>");
document.write("Now the Value of <b>a</b> is: " + a+ "<br><br><br>");

document.write("The Value of <b>--a</b> is: " + --a + "<br>");
document.write("Now the Value of <b>a</b> is: " + a + "<br><br><br>");

document.write("The Value of <b>a--</b> is: " + a-- + "<br>");
document.write("Now the Value of <b>a</b> is: " + a + "<br><br><br>");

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

document.write("a = 2; b = 1 " + "<br><br>")
document.write("--a = " + --a + "<br>");
document.write("a is: " + a + "<br><br>");

document.write("--a - --b = " + (--a - --b) + "<br>");
document.write("a is: " + a + "<br>" + "b is: " + b + "<br><br>");

document.write("--a - --b + ++b = " + (--a - --b + ++b) + "<br>");
document.write("a is: " + a + "<br>" + "b is: " + b + "<br><br>");

document.write("--a - --b + ++b + b-- = " + (--a - --b + ++b + b--) + "<br>");
document.write("a is: " + a + "<br>" + "b is: " + b + "<br><br>");

// ===========================================================================================================================================================

// Question No 3. Write a program that takes input a name from user & greet the user.

var userName = prompt("Please! Enter Your Name:");
alert("Welcome " + userName);

// ===========================================================================================================================================================

// Question No 4. Write a program to take input a number from user & display it’s multiplication table on your
// browser. If user does not enter a new number, multiplication table of 5 should be displayed by default

var num = prompt("Please Enter a Number:");
if (num === "" || num === null) {
    num = 5;
}
document.write("<h2>Multiplication Table of " + num + "</h2>");

for(let i = 1; i<=10; i++){
    document.write(num + " x " + i + " = " + (num*i) + "<br>")
}

// ===========================================================================================================================================================

//  Question No 5. Take a) Take three subjects name from user and store them in 3 different variables.
var subject1 = prompt("Please! Enter Your First Subject Name: ");
var subject2 = prompt("Please! Enter Your Second Subject Name: ");
var subject3 = prompt("Please! Enter Your Third Subject Name: ");

// // b) Total marks for each subject is 100, store it in another variable.
var totalMarks = 100;

// // c) Take obtained marks for first subject from user and stored it in different variable.
var obtained_1subject_Marks = Number(prompt("Please! Enter Your " +subject1 + " Marks: "));

// // d) Take obtained marks for remaining 2 subjects from user and store them in variables.
var obtained_2subject_Marks = Number(prompt("Please! Enter Your " +subject2 + " Marks: "));
var obtained_3subject_Marks = Number(prompt("Please! Enter Your " +subject3 + " Marks: "));

// document.write("<h3>Subject &nbsp; T.Marks &nbsp; Obt.marks &nbsp; Percentage</h3> <br>");

var percentage1 =(obtained_1subject_Marks / totalMarks) * 100 + "%";
var percentage2 =(obtained_2subject_Marks / totalMarks) * 100 + "%";
var percentage3 =(obtained_3subject_Marks / totalMarks) * 100 + "%";

// // e) Now calculate total marks and percentage and show the result in browser like this.(Hint: user table)
var result1 = subject1 + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + totalMarks + "&nbsp;&nbsp;&nbsp;" + obtained_1subject_Marks + "&nbsp;&nbsp;&nbsp;" + percentage1;
document.write(result1 + "<br>");

var result2 = subject2 + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + totalMarks + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + obtained_2subject_Marks + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + percentage2;
document.write(result2 + "<br>");

var result3 = subject3 + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + totalMarks + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + obtained_3subject_Marks + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + percentage3;
document.write(result3 + "<br>");

var obtainedMarks = obtained_1subject_Marks + obtained_2subject_Marks + obtained_3subject_Marks;
var totalPercentage = (obtainedMarks / (totalMarks*3)) * 100 

document.write("<b>" + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + (totalMarks*3) + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + obtainedMarks + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + totalPercentage + "</b><br>");