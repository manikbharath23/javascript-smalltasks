let h1=document.getElementById("h1")
let h2=document.getElementById("h2")

function updateDisplay(){
let date=new Date();
let hrs=date.getHours();
let min=date.getMinutes();
let sec=date.getSeconds();

hrs=hrs < 10 ? "0" +hrs :hrs;
min=min < 10 ? "0" +min :min;
sec=sec < 10 ? "0" +sec :sec;
h1.textContent=`${hrs} : ${min} : ${sec}`
let date1=date.getDate();
let month=date.getMonth()+1;
let year=date.getFullYear();
h2.textContent=`${date1} : ${month} : ${year}`

}
updateDisplay();
setInterval(updateDisplay,1000)