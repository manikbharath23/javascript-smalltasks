
//1.
// let add=new Function("a", "b", "return a + b;");
// console.log(add(5,3));

//2.
/*
let add=new Function("a","b","c",`
    if (a>b && a>c){
        return "a is bigger";
    }else if(b>c && b>a){
        return "b is bigger";
    }else{
        return "c is bigger";
    }
`);
console.log(add(2,3,4));

//3.
let even = new Function(`
    for (let i = 0; i <= 10; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
`);
even(); 

//4.
function details(name,age){
     this.name=name;
     this.age=age;
}
let p=new details("bharath",33);
console.log(p);

*/
//5.using prototype
function details(name,age){
     this.name=name;
     this.age=age;
}
let p=new details("bharath",33);
console.log(p);
console.log(Object.getPrototypeOf(p)===details.prototype);