
//1.Number DataType
let a=10
console.log(a)
let b=20
console.log(b)
console.log(typeof b)
let c=20.40
console.log(c)
console.log(typeof c)

//2.String DataType
let s1="abhiram"
console.log(s1)
console.log(typeof s1)
let g='sachin'
console.log(g)
console.log(typeof g)

//3.Bigint DataType
let num1=10n;
let big1=20n;
console.log(big1+BigInt(num1))
let num2=2;
let big2=20n;
console.log(big2+BigInt(num2))

//4.Boolean DataType
let a=10;
let b=20;
console.log(a>b)
let c=10;
let d=10;
let e=(c>=d);
console.log(e)
console.log(typeof e)

//5.null DataType
let n1=12;
n1=null;
console.log(n1)
console.log(typeof n1)

//6.undefined DataType
let name;
console.log(name);
function test() {}
console.log(test());

//7.Symbol DataType
let id1 = Symbol("id");
let id2 = Symbol("id");
console.log(id1);
console.log(id1 === id2);

//8.isNaN DataType
console.log(isNaN(25));
console.log(isNaN("apple"));
