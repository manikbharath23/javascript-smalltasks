let btn1=document.getElementById("btn1")
let h1=document.getElementById("h1")
let click="click"
btn1.addEventListener("click",()=>{
    if(h1.style.display==="none"){
    h1.style.display="block" 
    btn1.textContent="hide"
    }else{
        h1.style.display="none"
        btn1.textContent="show"
    }
})