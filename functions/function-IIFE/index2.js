
// (function(){
// console.log("this is a IIFE function!");

// })();


//1.
(function() {
    let n1 = 0, n2 = 1, n3;
    console.log(n1); 
    console.log(n2); 

    for (let i = 2; i < 10; i++) {
        n3 = n1 + n2;
        console.log(n3);
        n1 = n2;
        n2 = n3;
    }
})();


//2.fibonacci series
(function(){
    let prev=0,next=1,curr;
    console.log(curr);
    console.log(next);
for(let i=2;i<10;i++){
    next=prev+curr;
    console.log(next);
    prev=curr;
    curr=next;
}
})();


//3.
(function(){
   let a=3;
   if(a%2!=0){
    console.log("true");
   }else{
   console.log("false");
    false;
   }
})();
 

 //4.
function isPrime(num){
    if(num<=1) return false;
    for(let i=2;i<=Math.sqrt(num);i++){
        if(num%i===0)
            return false;

        }
        return true;
    }
    console.log(isPrime(7));


    //5.

   (function (num){
        let rem=0,armstrong=0,temp=num;
        while(num>0){
            rem=num%10;
            armstrong+=rem*rem*rem;
            num=Math.floor(num/10);
        }
        if(temp===armstrong){
            console.log("given num is armstrong");
            
        }else{
            console.log("given num is not armstrong");
            
        }
    })(153);