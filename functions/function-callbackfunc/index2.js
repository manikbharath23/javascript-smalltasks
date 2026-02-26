/*
/1.
function mainfunction(call){
    console.log("main function");
    call();
}
function greet(){
    console.log("hello this id call back function");
}
mainfunction(greet);

//2.
function mainfunction(swap){
    let a=20,b=40;
    console.log(a ,b);
    
   temp=a;
    a=b;
    b=temp;
    console.log( a , b);
    swap();
}
function display(){
    console.log("swap of 2 numbers");
    
}
mainfunction(display);


//3.hoisting is possible 
greet(display);
function greet(add){
    let a=20,b=30;
    let c=a+b;
    console.log(c);
    add();
}
function display(){
    console.log(greet);
}
    
//4.prototype
function greet(a){
let b="vivek";
a(b);
}
function display(name){
    console.log(name);
}
greet(display);
console.log(Object.getPrototypeOf(display)==a.prototype);

*/
//5.
function greet(hi){
let a=0,b=10;
for(let i=b;i>=a;i--){
    console.log(i);

}
hi();
}
function display(){
console.log("revers of num");
}

greet(display);