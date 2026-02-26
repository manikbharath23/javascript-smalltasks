//Named function 
//Example1:printing the oddnumbers 
function oddnumbers(a,b){
    for(let i=a;i<=10;i++){
        if(i%2!=0){
            console.log(i);
        }
        
    }
}
oddnum(1,10);


//Example2:printing the details of the student 
function studentInfo(name, age, course) {
console.log("Name:", name); console.log("Age:", age); console.log("Course:", course);
}
studentInfo("bharath", 52,"javascript");

//Example3:smallest of 3numbers


//exmaple1: function calling using subtraction

// function greet( a, b,task){
// console.log("this is addition");
// console.log(a-b);
// task(2,3)
// }
// greet(10,20,function mul(e,f){
// console.log("this is multiplication");
// console.log(e*f);
// })


// example2:printing the even numbers using calling function
// function funcname(task){
//     console.log("1");
//     task(1,10)
// }
// funcname(function(e,f){
//     for(let i=e;i<=f;i++){
//         if(i%2===0){
//             console.log(i);
//         }
//     }
// });

//example3:greatest of 3 numbers
// const callTask = (task) => {
//   console.log("arrow function");
//   task(10, 30, 50);
// };

// const findGreatest = (a, b, c) => {
//   if (a > b && a > c) {
//     console.log(a);
//   } else if (b > c) {
//     console.log(b);
//   } else {
//     console.log(c);
//   }
// };

// callTask(findGreatest);

//example4:
