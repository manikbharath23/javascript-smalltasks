let btn4=document.getElementById("btn4");
let body=document.body;
let current='light';

btn4.addEventListener("click",()=>{
    if(current=='light'){
        current='dark';
        body.style.backgroundColor="black";
        body.style.color="white";
        body.style.innertext="dark";
        btn1.innerHTML='dark theme'

    }else{
        current='light';
            body.style.backgroundColor="white";
            body.style.color="black";
        body.style.innertext="light";
                btn4.innerHTML='light theme'

    }
    console.log(current);
    
})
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


