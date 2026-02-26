let username="bharath"
let password="sss";
let code=prompt("enter u r password");

if(password==code){
para1.innerText="right password entered";
}
else{
para2.textContent="wrong password entered";
}
function entryPoint(){
let image1=document.getElementById("div1")
let image2=document.getElementById("span1")
let password="123";
let prompt=prompt("enter u r password");


if(password==prompt){
div1.innerText=para1.innerText+"<img src='https://tse2.mm.bing.net/th/id/OIP.qLs0jMMdDxcVw8nurR2_YQHaDN?pid=Api&P=0&h=180'>";
}else{
span1.innerText=para2.textContent+"<img src='https://tse2.mm.bing.net/th/id/OIP.hdAPUSDrvab-s3geO2AziAHaDu?pid=Api&P=0&h=180'>";
}
}