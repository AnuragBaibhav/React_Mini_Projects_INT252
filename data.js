// Example dataset and filter (now active so it shows in console)
let data = [
	{ name: "LPU", subject: "React", fees: 5000 },
	{ name: "CU", subject: "Angular", fees: 6000 },
	{ name: "PU", subject: "Vue", fees: 7000 }
];
console.log('Data:', data);
let expenses = data.filter(item => item.fees > 6000);
console.log('Expenses (>6000):', expenses);
// let number = [10, 20, 30, 40, 50];
// let final = [];
// number.forEach((a, b) => {
//     if (b % 2 == 0) {
//         final.push(a * 2);
//     } else {
//         final.push(a * 5);
//     }
// });
// console.log(final);

//MAP FUNCTION
console.log("Map Function");
let nums=[10,20,30,40,50];
nums.map((x,y)=>console.log(x,":",y));

//REVERSE FUNCTION
console.log("Reverse Function");
nums.reverse();
console.log(nums);

//LENGTH FUNCTION
console.log("Length Function");
let length=nums.length;
console.log(length);

//CASE CONVERSION
console.log("Case Conversion");
let friends=["Ram","Shyam","Krishna"]
friends=friends.map(name=>name.toUpperCase());
console.log(friends);

friends=friends.map(name=>name.toLowerCase());;
console.log(friends);

// friends=friends.map(name=>name.reverse(toUpperCase()));
// console.log(friends);

//FIND FUNCTION
console.log("Find Function");
let fruits=["Apple","Banana","Mango","Orange"];

let result=fruits.find(fruit=>fruit==="Mango");
console.log(result);

//SET FUNCTION
console.log("Set Function");
let letters=["a","b","c","a","b","c"];
let set=new Set(letters);
console.log(set);

//FROM FUNCTION
console.log("From Function");
let text="Hello World";
let arr=Array.from(text);
console.log(arr);

//SPLITE FUNCTION
console.log("Split Function");
let message="Hello World";
let words=message.split(" ");
console.log(words);

//JOIN FUNCTION
console.log("Join Function");
let cars=["BMW","Audi","Ferrari"];
let car=cars.join(" & ");
console.log(car);

//SUM FUNCTION
console.log("Sum Function");
let values=[10,20,30,40,50];
let sum=values.reduce((a,b)=>a+b,0);
console.log(sum);

//SPREAD OPERATOR
console.log("Spread Operator");
let combined=[...nums,...friends,...fruits,"Surasa"];
console.log(combined);

//DESTRUCTURING
console.log("Destructuring");
let[a,b,c,d]=fruits;
console.log(a,b,c,d);