////////// Part 1///////////
//1//
let x='123';
let y= Number(x);
console.log(y+7);

//2//
let variable = 0;
if (!variable){
   console.log('invalid');
}

//3//
for (let i = 1; i < 10; i++) {
    if (i%2 === 0) { 
        continue   
    }
    console.log(i);  
}

//4//
let arr=[1, 2, 3, 4, 5];
let z= arr.filter(num => num % 2 === 0);
console.log(z);

//5//
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let merged = [...arr1, ...arr2];
console.log(merged);

//6//
let day = 2;

switch(day) {
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid day");
}

//7//
let string = ["a", "ab", "abc"];
let length = string.map(string => string.length);
console.log(length); 

//8//
function checkNumber(num) {
    if (num % 3 === 0 && num % 5 === 0) {
        return "Divisible by both";
    }
    else{
        return "Not divisible by both";
    }  
}
console.log(checkNumber(15));

//9//
let square = num => num * num;
console.log(square(5));

//10//
function personInfo({name, age}) {
    return `${name} is ${age} years old`;
}

let person = {
    name: "John",
    age: 25
};
console.log(personInfo(person));

//11//
function sum(a,b,c,d,e) {
    return a+b+c+d+e;
}
console.log(sum(1,2,3,4,5));
 

//13//
function largestNumber(arr){
    return Math.max(...arr);
}
console.log(largestNumber([1,3,7,2,4]));

//14//
function getKeys(obj){

    return Object.keys(obj);
}
let person1 = {
    name:"John",
    age:30
};
console.log(getKeys(person1));

//15//
function splitWords(sentence){
    return sentence.split(" ");
}
console.log(splitWords("The quick brown fox"));






////////// Part 2///////////
/* 1)
   forEach
   بلف بيها على كل element في ال array

   for...of
   بستخدمها عشان ألف على values
 
*/
 
/* 2)
      Hosting    js قبل ما تشغل الكود بتطلع ال (fun,var) في اول الكود
      TDZ        قبل ما أعمل تعريف لـ let ,var,const

 */



/* 3)
   ==  comparison operator between values +(type coercion) 'true'
   === comparison operator between value & data type    'false'
*/

/* 4)
   try
   بحط فيه الكود اللي ممكن يعمل error.

   catch
    بتعامل مع ال error

 */

/* 5)
    type conversion 
    لما احول ال data type by methods 
    ex) let x='123';
        let y= Number(x); //123

    type coercion   
    js  لما تحول ال (data type automatically)
    ex) let x=1;
        conle.log(1+''); //'1'
*/  