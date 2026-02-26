
//1.
let data=function (a){
for(let i=0;i<a.length;i++){
console.log(a.charAt(i));  
}
}
data("sai");


//2.
let a=function(a,b,c,d){
let total=0;
total=total+a+b+c+d;
console.log(total);

}

//3.
a(10,20,30,40);
let reverse_number=function(a){
var rem=0,rev=0,temp=a;
while(a>0){
rem=a/10;
rev=rev*10+rem;
a=math.floor(a%10);
}
if(temp===rev){
return "true";
}else{
return "false";
}
}
console.log(reverse_number(123));
console.log(reverse_number(121));



//4.

let a=function(b){
let rem=0,pal=0,temp=b;
while(b>0){
rem=b/10;
pal=pal*10+rem;
b=Math.floor(b%10);
}
if(temp===b){
console.log("pallindrome");
}else{
console.log("not an pallindrome");
}
}
a(121);


//5.
function countVowels(str) {
let count = 0;
for (let i = 0; i < str.length; i++) {
let ch = str[i].toLowerCase();  

if (ch === 'a' ||ch === 'e' ||ch === 'i' ||ch === 'o' ||ch === 'u') {
count++;
}
}
console.log("Total vowels:", count);
}
countVowels("Bharath");

