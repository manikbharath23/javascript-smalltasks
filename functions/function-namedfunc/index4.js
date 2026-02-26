
//1.
function add(a, b) {
    let c = a + b;
    console.log("Sum:", c);
}
add(30, 40);


//2.
function Largest_of_ThreeNumbers(a,b,c){

if(a>b && a>c){
console.log("a is greater");   
}else if(b>c && b>c){
console.log("b is greater");   
}else{
console.log("c is greater");   
}}
Largest_of_ThreeNumbers(10,30,20);

 //3.

 function num(a,b){
for(let i=a;i<=b;i++){
    console.log(i);
    
}
 }
 num(0,10);
 
//4.

   function n(a){
if(a%2==0){
    console.log("even");    
}
else{
        console.log("odd");
}
   }
   n(22);

   //5.
   function person(name,age){
this.name=name;
this.age=age;
   }
   person.prototype.greet=function(){
    console.log(" this.name is "+ this.name +" this.age is "+ this.age);
   };
   let person1=new person("vivek",22);
   let person2=new person("sai",23);
person1.greet();
person2.greet();
