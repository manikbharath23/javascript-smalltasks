let btn1=document.getElementById("btn1")
let div1=document.getElementById("loginmodal")
let btn2=document.querySelector("span")
div1.style.right="-350px"
div1.style.transition="2s ease";
btn1.addEventListener("click",()=>{
 //   div1.style.display="none";
    if(div1.style.right=="-350px"){
        div1.style.right="0px";
    }
else{
    div1.style.right="-350px";
}
})
btn2.addEventListener("click", () => {
    div1.style.right = "-350px";
});