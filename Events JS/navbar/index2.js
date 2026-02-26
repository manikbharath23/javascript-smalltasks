let btn1=document.getElementById("btn1");
let body=document.body;
let current='light';

btn1.addEventListener("click",()=>{
    if(current=='light'){
        current='dark';      
        body.style.backgroundColor="black";
        body.style.color="white";
        body.style.innertext="dark";
        btn1.innerHTML='dark theme'
        body.style.transitionDuration="2s"

    }else{
        current='light';
            body.style.backgroundColor="white";
            body.style.color="black";
        body.style.innertext="light";
                btn1.innerHTML='light theme'

    }
    // console.log(current);
    
})
