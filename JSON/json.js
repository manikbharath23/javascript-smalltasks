let a=[
{name:"abhi",
age:22,
address:"hyd"
},

{name:"ram",
age:22,
address:"kphb"
},

{name:"naveen",    
age:22,
address:"karminagar"
}

]
console.log(a);
let s=JSON.stringify(a)
let obj=JSON.parse(s)
console.log(s.address);
console.log(obj);

a.forEach(element => {
let div1=document.getElementById("div")
let h1=document.createElement("h1")
let p=document.getElementById("p")
h1.textContent=element.name
p.textContent=element.age
});