/*
let body=document.body
console.log(body);
let URL=document.URL
console.log(URL);
let basicuri=document.basicuri
console.log(basicuri);


let links=document.links
console.log(links);
let title=document.title
console.log(title);
let images=document.images
console.log(images);
*/

//indirect access methods
let id=document.getElementById("h1");
console.log(id.innerHTML);
let cls=document.getElementsByClassName("classname");
console.log(cls);
let sec=document.querySelector("h1");
console.log(sec);
let name=document.getElementsByName("username");
console.log(name);