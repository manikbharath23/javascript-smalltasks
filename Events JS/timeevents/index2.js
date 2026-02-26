let h1=document.getElementById('h1')
let reset1=document.getElementById("reset")
let start1=document.getElementById("start")
let stop1=document.getElementById("stop")

let count=3
let timer=null;
start1.addEventListener("click",()=>{
let timer=setInterval(()=>{
h1.textContent = count;
is_running=true;
count--;    
},1000)
});

stop1.addEventListener("click",()=>{
    clearInterval(h1);
    h1=null;
    // music.onplay
})

reset1.addEventListener("click",()=>{

    h1.textContent=count;
    count=3;
})