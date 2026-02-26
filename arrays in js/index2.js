let a=[10,"bharath",33,99];
//1.type of an array
console.log(a);
console.log(typeof a);

//2.multiple values
let fruits=new Array("apple","banana","orange");
console.log(fruits[2]);

//3.push()
console.log(fruits.push("cherry","pineapple"));
console.log(fruits);

//4.pop()
console.log(fruits.pop());

//5.shift()
console.log(fruits.shift());
console.log(fruits);

//6.unshift()
console.log(fruits.unshift("pineapple"));
console.log(fruits);

//7.concat()
let proteins=["eggs","protein powder","oats"]
let combine=fruits.concat(proteins)
console.log(combine);

//8.slice
console.log(combine.slice(1,4));

console.log("------------");
console.log(combine);
console.log("------------");

//9 splice
console.log(combine.splice(1,3));
console.log(combine);

//10.indexof
console.log(combine.indexOf("banana"));

//11.includes
console.log(fruits.includes("milk"));

//12.forEach()
fruits.forEach(function(fruits,index){
    console.log(index,fruits);
})
fruits.forEach((fruits,index)=>console.log(index,fruits));
//13.map()
let length=fruits.map(fruits=>{fruits.length})
console.log(length);

//14.flatMap()
let arr=["apple","banana"]
let result=arr.flatMap(fruits=>fruits.split(""));
console.log(result);

//15.reduce()