/* //let apple = "red"
//console.log(apple)

let fruits = ["apple", "banana",55, {name:"tharun"}]

//console.log(fruits)

//for comment any selected one in this javascript file use alt+shift+A



const games = {              //creating an object in console
    cricket:"Virat",
    football:"Ronaldo",
}

//console.log(games)
//console.log(typeof games) //object
//console.log(typeof fruits) //object
//console.log(Array.isArray(fruits)) //true

//operators

//1. Arithmetic operators(addition)
var a = 30
var b = 20
//document.write("Addition result: ",a+b,"<br>")
//document.write("Subtraction result: ",a-b,"<br>")
//document.write("Multipication result: ",a*b,"<br>")
//document.write("Division result: ",a/b,"<br>")
//document.write("Remainder result: ",a%b,"<br>")
//1.Addition operations(Increment and Decrement)

var c = 60
c++

//document.write("Increment result: ",c,"<br>")
var d = 15
d--
//document.write("Decrement result: ",d,"<br>")

//Conditions

var game = "Cricket"
let captain = "Dhoni"
const tennis = "Sania"
//if (game=="somthing") {
  //  document.write("Captian of the team is: ",captain)
//}else if (tennis=="Sonia") {
  // document.write("Correct")
//}else {
  //  document.write("Nothing is matching")
//}

//relational operators
var age = 16
//if (age>=18) {
  //  document.write("Eligible for voting")
//}else {
  //  document.write("Not eligible for voting")
//}

//logical operators

var age = 16
//if (age>=18 && age<=25) {
  //  document.write("Eligible for applying police job")
//}else if (age>25 && age<=30) {
  //  document.write("OC candidates extention for age up to 30")
//}else if (age>30 &&  age<=35) {
  //  document.write("sc/st candidates extention for age up to 35")
//}else {
  //  document.write("Not eligible for applying police job")
//}

/* var x = 10
var y = 20
var z = 30 */
//if (x!==y && x<y) {
    //document.write("Yes correct answer")
//}else if (x<y || y>z) {
  //  document.write("blue color")
//}else {
  //  document.write("No correct answer")
//}

//operators
//document.write(2+3==6?"Correct answer":"Wrong answer")

/* var x = 100
var y = 50
x>y?document.write("Green colour"):document.write("Red colour") */


//Dailog boxes in javascript
/* 1.alert 
2.prompt
3.confirm */

/* alert("This is an alert message")
prompt("Please enter you name")
confirm("Are you sure..?") */
/* if (10<5) {
  alert("10 is greater than 5")
}else {
  alert("Wrong answer")
} */



/*   var woman = confirm("Are you a woman")
  if (woman) {
    let name = prompt("Enter your name")
    document.write("Welcome madam "+name + " welcome to our website")
  }else {
     let name = prompt("Enter your name")
     document.write("Welcome sir "+name + " welcome to out website")
  } */




    


     //Type convertions

   /*   var a = "55"
     var b = 20
     var d = parseInt(a)

     var p = String(b)
     document.write(typeof b,"<br>")
     document.write(typeof p) */


     
//start

var a = 10
var b = String(a)
//document.write(typeof b)


//end


//start 15Switch cases in javascript11

/* switch (true) {
  case (10<5):
    myAnswer = "green colour"
  break;

  case(5<3):
myAnswer = "red colour"
  break;
  
  case(5!==5):
myAnswer = "orange colour"
  break;

  

  default:
  myAnswer = "no colour"
  break;
}

document.write(myAnswer) */


//let name = prompt("Enter your name")
//let marks = prompt("Enter your marks")

/* 
switch (true) {
  case(marks>=90):
     result = "S Grade"
  break;

  case (marks>=80 && marks<90):
    result = "A Grade"

  break;

  case (marks>=70 && marks<80):
    result = "B Grade"

  break;

  case (marks>=60 && marks<70):
    result = "C Grade"

  break;

  case (marks>=50 && marks<60):
    result = "D Grade"

  break;

  default:
    result = "Sorry you are failed"

  break;
}
document.write("Hello "+name+" your result is: "+"<h1>"+result+"</h1>") */


//Functions in javascript

 //example 
 /* function goodStart() {
  //console.log("This is testing function")
  document.write("Apple is red in colour"+"<br>")
 }

 //goodStart();  we can call function multiple times
  goodStart();
   goodStart();
   goodStart();
   goodStart();
   goodStart(); */





//Scopes in javascript (are 3 types 1.Global scope 2.Function scope 3.Block scope)
//1.Global scope

/* var apple = "red"
let orange = "orange"
const banana = "yellow"

function fruit() {
  document.write(apple+"<br>")
  document.write(orange+"<br>")
  document.write(banana+"<br>")
}
fruit(); */


//end

//2.Function scope

// Search Filter Functionality
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const movieCards = document.querySelectorAll('.movie-card');

// Search button click event
searchBtn.addEventListener('click', filterMovies);

// Search on Enter key press
searchInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        filterMovies();
    }
});

// Real-time search as user types
searchInput.addEventListener('input', filterMovies);

function filterMovies() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    movieCards.forEach(card => {
        const movieName = card.querySelector('.movie-name-grid').textContent.toLowerCase();
        
        if (searchTerm === '') {
            // Show all movies if search is empty
            card.style.display = 'flex';
        } else if (movieName.includes(searchTerm)) {
            // Show matching movies
            card.style.display = 'flex';
        } else {
            // Hide non-matching movies
            card.style.display = 'none';
        }
    });
}


 