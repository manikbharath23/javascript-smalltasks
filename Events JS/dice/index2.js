let h1=document.querySelector("h1")
let btn1=document.getElementById("btn1")

h1.addEventListener("click",()=>{
    h1.textContent=Math.floor(Math.random()*6)+1;
    // btn1=h1;
})