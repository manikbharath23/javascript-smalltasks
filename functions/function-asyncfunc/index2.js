//1.

async function greet() {
    return `"hello Async!"`;
}
greet().then(msg=>console.log(msg));


//2.

async function greet(){
    let a=10,b=23;
    let c=a+b;
    return c;
}
greet().then(msg => console.log
(msg));


//3.

async function greet(){
    let a=10;
    let b=20;
    console.log(" before swapping of 2 numbers :"+a,b);
    
    temp=a;
    a=b;
    b=temp;
    console.log("after swapping of 2 numbers :"+a,b);
    
}

//4.

greet().then(msg => console.log(msg));
async function greet(){
    let a=153,temp=a,s=0;
    while(a>0){
        let r=a%10;
         s+= r*r*r;
        a=Math.floor(a/10);
    }
    if(temp===s){
        return true;
    }
    else{
        return false;
        
    }
}
greet().then(msg => console.log(msg)
);


//5.
async function greet(){
let a="bharath";
for(let i=0;i<a.length;i++){
    console.log(a.charAt(i));
}
return "done";
}
greet().then(msg => console.log(msg));