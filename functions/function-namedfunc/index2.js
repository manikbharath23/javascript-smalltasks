//functions with return type and function calling 
function greet(){
    let a=230;
    return a;
}
 console.log(greet());
// 1.functions with parameters and arguments
// function hai(a,b){
//     let c=a+b;
// console.log(c);
// }
// hai(30,40)


// 2.functions with less parameters and more arguments
// function hai(a,b){
//     let c=a+b;
// console.log(c);
// }
// hai(60,40,60,70)

// 3.functions with more parameters and less arguments
// function greet(a,b,d){
//     console.log(a,b,d)
// }
// greet(10,30) //d is undefined means not defined


// 4.function with this keyword
// this is window object
// var a=30
// function thiskey(){
//     var a=40
//     console.log(a);
// console.log(this.a);// shows the global variable value
// console.log(window.a);//shows the local variable value 
// }
// thiskey()

// hoisting:
// a function or a variable calling before its declaration 
// hoisting is possible for named function this keyword is possible in hoisting 
// greet()
// function greet(){
//     console.log("hello developers");
// }

// if it is reach out of the arguments we will get nan
// function addition(a,b){
//     let c=a+b;
//     console.log(arguments[0]+arguments[5]);//nan
// }
// addition(60,70,80,43,22)

//prototype
// function greet(){
//     console.log("hello developer");   
// }
// greet()
// let a=new greet();
// //console.log("prototype" in greet);
// console.log(Object.getPrototypeOf(a)==greet.prototype);

// function * generator(){
//     yield "yield 1"
//     yield 2+3
//     yield "yield 3"
//     yield "yield 4"
// }
// let gen=generator()
// console.log(gen.next().value);
// console.log(gen.next().done);
// console.log(gen.next().done);
// console.log(gen.next().value);
// console.log(gen.next().done);
//generator function more arugments and less parameters

//yield and this keyword
// var b=30
// function* gen(a ,b){
//     yield a+b
//     yield this.b;
//     console.log(arguments[3]);
// }
// let a=gen(10,20,30,40)
// console.log(a.next().value);
// //console.log(a.next())

// //prototype
// function* gen(a ,b){
//     yield a+b
//     yield this.b;
//     console.log(arguments[3]);
// }
// let a=gen(10,20,30,40)
// console.log("prototype" in a);  //false
// console.log(Object.getPrototypeOf(a)==gen.prototype); //true

//Anonymous function
// let a=function (){
// console.log("this is anonymous function");
// }
// console.log(a());

//anonymous function 
// function with parameter
// let a=function(a,b){
//     console.log(a+b);
// }
// a(10,30)

// //functions with more parameters and less arguments
// let a=function(a,b,c){
//     console.log(a,b,c);
// }
// a(20,40) //c will be undefined 

//functions with less parameters and more arguments
// let a=function(a,b){
//     console.log(a,b);
//     console.log(arguments[3]);

// }
// a(10,20,30,40)

// 4.function with this keyword
