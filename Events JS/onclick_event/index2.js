let div1=document.getElementById("div1")
let h1=document.getElementById("h1")

// div1.addEventListener("click",()=>{
//     div1.style.color="red";
//     h1.style.backgroundColor="green";
//     h1.innerHTML="ouch"
// })


div1.addEventListener("mouseout",()=>{
    div1.style.color="red";
    h1.style.backgroundColor="green";
    h1.textContent="ouch"
})