/*
const student= {
    fullName : "Muskan Raj",
    age : 24,
    isFollow : "true",
    address : "nawada"
};
student["age"] = student["age"] +2;
console.log(student["age"]);

const product =  {
 productName : " ball Pen",
 productPrice : 20,
 color: "blue",
productRating : " 4 star"
};
console.log(product);

const profile = {
 UserName :  "@travel_smile_sync",
 isfollow : "true",
 followers : 2790,
 following : 1300,
 post : 51,
}
console.log( typeof profile["post"]);

let a = 89;
let b = 90;
console.log("a + b = ", a + b );

let z = 90;
let y = "90";
console.log(z===y);

{
    let age = 25;
    if(age>=18){
        console.log("you can vote ");
    }
    else{
        console.log("you can't vote ");
    }
}
let mode = "light";
let color;
if(mode==="dark"){
    color = "black";
}
if(mode==="light"){
    color = "white";
}
console.log(color);



alert("hello india")

let name = prompt("say anything")
console.log(name);

let number = prompt("enter a number ");
if(number%5 ==0){
    console.log(number , "is multiple of 5");
}
else{
    console.log(number, "is not multiple of 5");
}

{
let score = prompt("enter score ");
if(score>=90 && score<100){
   console.log("grade A");
}
else if(score>=80){
    console.log("grade B")
}
else if(score>=70){
    console.log("grade C")
}
else if(score >=60){
    console.log("grade D")
}
else{
    console.log("fail");
}
}

let string = "javascript";
let size = 0
for(let value of  string){
    console.log(value);
    size++;
}
console.log(size);

let guessNum = 90;
let num = prompt("enter guessing number ");
while(num!= guessNum){
num = prompt("guess again plzzz number ");

}
console.log("Congratulation you enter right number")

let str = "muskanRaj";
let str2 = "AbhishekKumar";
let newS = str.toUpperCase();
console.log(str);
console.log(newS);


 let x = prompt("Enter name without space ");
 let y = "@" + x + x.length ;
 console.log(y);
 
 let marks = [89,90,77,12,34,20];
  let sum = 0;
  for(value of marks){
    console.log(value);
    sum = sum + value;}
    let avg = sum / marks.length;
    console.log(`the avg marks of the length  = ${avg}`);
  


    let item =[250, 645, 300, 900, 50];

    let idx = 0;
    for(value of item){
     let offer = value/10;
     item[idx] = item[idx] - offer;
     console.log(`the item are after offer = ${item[idx]}`)
    idx++;}

    let item = ["lays", "kurkure", "lichi"," mango", "Water", "mobile"]
    console.log(item);
    
   let company = ["accenture", "SBI", "infosys", "CETPA", "capgemini"];
   console.log(company);
company.splice(1, 1 , "BOB");
company.push("AMAZON");


function myfunction(){
    console.log("hey i'm muskan raj");
    console.log("say whatever, is on mind");
}
 myfunction();
 

 function sum(x,y){
    console.log(" sum = " , x+y);
 }
 sum(9,12);
 


function logic(str){
    let count = 0;
for( let value of str){
console.log(value);
if(value=="a" || value=="e" ||value=="i" ||value=="o" ||value=="u" ){
    count++;
}
}
    console.log( "vowel= " , count);

}
logic("apna college")


let z = [9,8,6,2,4,10];
z.forEach((num) => {
    console.log(num*num);
});

let marks = [80,121,78,88,99];
 let z = marks.filter((value) =>{
    return value>90;
}
);

console.log(z);
*/
let newBtn = document.createElement("button");
newBtn.innerText = "click me";

newBtn.style.color = "white";
newBtn.style.backGroundColor = "red";
document.querySelector("body"),prepared(newBtn);