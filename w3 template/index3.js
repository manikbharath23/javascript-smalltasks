navbar
let body=document.body
let navbar=document.getElementById("navbar")
navbar.style.border="2px solid";
navbar.style.backgroundColor="black";
navbar.style.color="white";
let ul=document.appendChild;
ul.style.display="flex";

//img
let img=document.getElementById("container-2")
let index=0;
setInterval(()=>{
    index=(index+1)%3;
    container2.style.transform=`translateX(-${index*300}px)`;

},2000);