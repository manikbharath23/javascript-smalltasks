let h1=document.querySelector("h1")
console.log(h1);
let div=document.querySelector("div")

console.log(div);
h1.style.display="none"
  h1.style.border="2px solid"
h1.style.width="100px";
h1.style.height="100px";
h1.style.textAlign="end" 

let h2=document.getElementById("h2")
function demo(){
 h1.style.display="block"
 h1.textContent="skip ad"

}
setTimeout(demo,3000)


