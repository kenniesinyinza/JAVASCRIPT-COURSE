/*/for
let name = [ "HTML", "CSS", "Javascrip, "python" ];
name.forEach(function(name){
    console.log(name)
});

// map
let number = [2,4,6,5,8,9,3];
let doubled = number.map(function(num){
    return num * 2;
});
console.log(doubled);
//filter
let age = [12,18,23,15,30];
 let adults = age.filter(function(age){
    return age >=23;
 })
 console.log(adults);

 ///find
 let result = number.find(function(num){
    return num >5;
 });
console.log(result);
*/ 
let language =["HTML", "CSS" , "Javascript", "pyton"];
language.forEach(function(language){
    console.log(language);
}) 
let number = [5,10,15,20];
let doubled =number.map(function(num){
    return num * 3;
});
console.log(doubled);
let ages = [12, 17, 20, 25, 15, 30];
let adult = ages.filter(function(age){
    return age >= 18
})
console.log(adult);
let scores = [35, 45, 60, 80, 90];
let mark = scores.find(function(scores){
    return scores > 50;
})
console.log(mark);
/// map() it create array and change every items while 
// filter() it select item that meet condition 
