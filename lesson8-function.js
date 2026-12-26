//create and calling
function greet(){
    console.log("welcome to java script");
}
greet();
greet();
//parameter one amd two
function greet(name){
    console.log("hello " + name);
}
greet("ken");
greet("jane");
greet("mapalo");

function add(a,b){
    console.log(a+b);
}
add(10,40);
add(56,3);
add(12,4);
  
//returning
function add(a,b){
    return a+b;
}
let result = add(10,20);
console.log(result);

// multply
function multiply(a,b){
    return a*b;
}
 result = multiply(5,4);
 console.log(result) ;

 function add(a,b){
    return a+b;
 }
 function subtract(a,b){
    return a-b;
 }
 function multiply(a,b){
    return a*b;
 }
 function divide(a,b){
    return a/b;
 }
  console.log(add(20,10));
  console.log(divide(10,20));
   console.log(subtract(20,10));
  console.log(multiply(10,20));
  
  function greet(){
    console.log("hell0 kenny , welcome to programming");
  }
  greet();

 function area(length,width){
    return length * width ;
 }
 console.log(area(2,4));

 

 function calculateAge(birthyear,currentyear){
   return birthyear - currentyear;
 }
 console.log(calculateAge(2013,2026));

  
function calculateAge(birthyear,currentyear){
    return birthyear - currentyear;
}
console.log(calculateAge(2013-2026));
