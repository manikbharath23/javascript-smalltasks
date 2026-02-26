let h1=document.getElementById("h1")
let btn1=document.getElementById("btn1")
let btn2=document.getElementById("btn2")
let btn3=document.getElementById("btn3")
btn1.style.backgroundColor="green"
btn2.style.backgroundColor="yellow"
btn3.style.backgroundColor="red"

// btn1.addEventListener("click",()=>{
//     let timer=setInterval(() => {
        
//         h1.textContent=count;
//         count++;
//     }, 1000);
//     btn2.addEventListener
// })


let hour=0,min=0,sec=0;
let timer=null;

function updateDisplay(){
h1.textContent=`${hour}:${min}:${sec}`

}
btn1.addEventListener("click",()=>{
    if(timer) 
        return ;
    timer=setInterval(() => {
        sec++;
        if(sec===60){
            sec=0;
            min++;
        }
        if(min===60){
            min=0;
            hour++;
        }
        updateDisplay();
    }, 1000);
})
btn2.addEventListener("click",()=>{
    clearInterval(timer)
    timer=null;
})
btn3.addEventListener("click",()=>{
    clearInterval(timer)
    timer=null;
    hour=min=sec=0;
    updateDisplay();
})