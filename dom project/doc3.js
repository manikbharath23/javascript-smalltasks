let body=document.body
console.log(body);


//navbar
let navbar=document.getElementById("nav1")
console.log(navbar);
navbar.classList.add("navbar1")





let ul1=document.getElementById("ul1")
let ul2=document.getElementById("ul2")

//styling
//navbar.style.border="2px solid red"
navbar.style.width="99vw"
navbar.style.height="6vh"
navbar.style.position="sticky"



//liststyling
//li1.style.border="2px solid RED"
//li2.style.border="2px solid RED"

//REMOVE DOTS
li1.style.listStyle="none"
li2.style.listStyle="none"

//section creating
let s1=document.getElementById("s1");
//s1.classList.add("section1")

let contain=document.getElementById("contain")
//contain.style.display="block"
//contain.style.border="2px solid red";
//contain.style.width="99vw"
//contain.style.height="6vh"

let c1=document.querySelector("container")
console.log(c1);
let c2=document.createElement("div");
document.body.appendChild(c2)
c2.style.border="2px solid red"
c2.style.width="99vw"
c2.style.height="60vh"
/*
let c2 = document.createElement("container1");
c2.innerHTML = `<h3>Frontend Practice provides you with the</h3>
                      inspiration and resources to create 
                              beautiful websites.`;
document.body.appendChild(c2);
*/