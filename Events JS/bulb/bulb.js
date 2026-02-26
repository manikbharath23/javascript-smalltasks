let on=document.getElementById("switchon")
let of=document.getElementById("switchoff")
let btn1=document.getElementById("btn1")
let current="off";

on.style.display="none"


btn1.addEventListener("click",()=>{
if(current==="off"){
on.style.display="block"
of.style.display="none"
current="on"
}else{
on.style.display="none"
of.style.display="block"
current="off"
}
})