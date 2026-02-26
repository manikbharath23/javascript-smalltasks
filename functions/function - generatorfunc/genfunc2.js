/*
//1.
function* numberGenerator(n) {
    for (let i = 1; i <= n; i++) {
        yield i;
    }
}

let gen = numberGenerator(5);
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
console.log(gen.next().value); // 3
console.log(gen.next().value); // 4
console.log(gen.next().value); // 5

//.2
function*genfunc(a,b){
if(b>a){
    yield "b is greater";
}else{
    yield "a is greater";
}}
let result = genfunc(20, 40);
console.log(result.next().value);


//3.
function genfunc(str) {
    let vowels = "aeiouAEIOU";
    let vowelcount = 0;
    let normalcount = 0;

    for (let i = 0; i < str.length; i++) {
        let ch = str[i];
        if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
            if (vowels.includes(ch)) {
                vowelcount++;
            } else {
                normalcount++;
            }
        }
    }

    console.log("Vowel count:", vowelcount);
    console.log("Normal character count:", normalcount);
}
genfunc("bharath");

//4.
function* rectangleArea(length, breadth) {
    yield length * breadth;
}

let area = rectangleArea(10, 5);
console.log("Area of rectangle:", area.next().value);

*/
//5.
function* greet(a,b){
    console.log(a,b);
    
    let temp=a;
    a=b;
    b=temp;

    yield [a,b];
}
let result=greet(10,30);
console.log(result.next.value);