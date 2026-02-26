let s="abhi"
console.log(s);
console.log(typeof s);
let s1=`   abhi, ram ,sachin    `
console.log(s1);
console.log(typeof s1);
//1.length
console.log(s.length);

//2.charAt(index)
for(let i=0;i<s.length;i++){
console.log(s.charAt(i));
}

//3.charCodeAt(index)
for(let i=0;i<s.length;i++){
console.log(s.charAt("i"));
}

//4.indexOf()
console.log(s.indexOf("h"));

//5.lastIndexOf
console.log(s.lastIndexOf("h"));

//6.include
console.log(s1.includes("ram"));

//7.startsWith
console.log(s1.startsWith("a"));

//8.endsWith
console.log(s1.endsWith("q"));

//9.slice(start,end)
console.log(s1.slice(2,5));

//10.substring
console.log(s1.substring(2,5));

//11.substr
console.log(s1.substr(4,7));

//12.toUpperCase()
console.log(s1.toUpperCase());

//13.toLowerCase()
console.log(s1.toLowerCase());

//14.trim()
console.log(s1.trim());

console.log("h1"+s1.trimStart());

console.log(s1.trimEnd());


//15.replace(search,replacement)
console.log(s1.replace("a","ll"));

//15.replaceAll(search,replacement)
console.log(s1.replaceAll("a","K"));

//16.split()
console.log(s1.split());

//17.concat(combine both string)
let combine=s1.concat(s)
console.log(combine);
//18.atIndex()
// console.log(s1.atIndex(3));
