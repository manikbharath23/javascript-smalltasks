let username=document.getElementById("username");
let password=document.getElementById("password");
let btn1=document.getElementById("btn1")


btn1.addEventListener("click",()=>{
    if(password.type=="password"){
        password.type="text"
        btn1.textContent="hide"
    }
    else{
        password.type="password"
            btn1.textContent="show"
    }
})