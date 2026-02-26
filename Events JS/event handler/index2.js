let gp=document.getElementById("div1")
let p=document.getElementById("div2")
let c=document.getElementById("div3")



gp.addEventListener("click",(event2)=>{
    event2.stopPropagation();
     console.log(event2.target.id);
     if(event2.target.id==div1){

         console.log("gp");
     }
    
})
p.addEventListener("click",(event1)=>{
    event1.stopPropagation();
     console.log(event1.target.id);
      if(event1.target.id==div2){

         console.log("p");
     }
    // console.log("p");
    
})
c.addEventListener("click",(event)=>{
        event.stopPropagation();
        console.log(event.target.id);
         if(event.target.id==div3){

         console.log("c");
     }
        
    // console.log("c");
    
})