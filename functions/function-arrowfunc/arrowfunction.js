/*
syntax:variable functionname=(parameters)=>{
    console.log("something");
}
function(arguments)
*/

/*
//1.Arrowfunction with return type 
let arrowfunc=(a,b)=>{
return a*b;
}
console.log("arrow functio with return type : " + arrowfunc(2,3));
*/

/*
//2.
let greet=(a,b)=>{
for(let i=a;i>=b;i--){
    console.log(i);
}
}
greet(10,0);
*/

/*
//3.
let greet=(a)=>{
    for(let i=0;i<a.length;i++){
    console.log(i);
    }
}
greet("shivaa");
*/

/*
//4.
let greet=(a,b)=>{
for(let i=a;i<=b;i++){
    if(i%2==0){
        console.log(i);
}}}
greet(0,20);
*/

//5.
let greet=()=>{
console.log("hi");
return {};
};
const a= greet();
console.log(Object.getPrototypeOf(a));