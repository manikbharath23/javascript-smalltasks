let body=document.body
/*   <input type="search" id="">*/
body.innerHTML=`<h1 id=h1>JAVA</h1>
<a href="#h">home</a>
<a href="#a">about</a>
<a href="#c">content</a>
<p id="para1"> Java is a high-level, object-oriented, and platform-independent programming language developed by James Gosling at Sun Microsystems in 1995, which is now owned by Oracle Corporation. It follows the principle of “Write Once, Run Anywhere,” meaning that once a Java program is written, it can run on any device that supports the Java Virtual Machine (JVM). Java is widely known for its robustness, security, and automatic memory management through garbage collection. It supports multithreading, allowing multiple tasks to run simultaneously, and provides a rich set of libraries and APIs that simplify application development. Java is extensively used in various fields such as web applications, Android app development, enterprise software, scientific computing, big data technologies like Hadoop, and financial services. Because of its versatility, stability, and performance, Java continues to be one of the most popular and reliable programming languages in the world.</p>
<br>

<div style="display: flex; justify-content: center; align-items: center; height: 100vh;">
  <img id="img1" src="https://images.surferseo.art/ec72ee91-4231-4e7f-9300-da9cf8ce1edb.png">
</div>

<br>
<h2 id="h2">Key Features of Java</h2>

<br>
<b>Object-Oriented –</b> Everything in Java is based on classes and objects.
<br>
<b>Platform-Independent –</b> Java programs are compiled into bytecode, which runs on the Java Virtual Machine (JVM), allowing it to work on any device that supports the JVM (“Write once, run anywhere”).
<br>
<b>Robust and Secure –</b> Java has strong memory management and security features.
<br>
<b>Multithreaded –</b> It supports running multiple threads (tasks) simultaneously.
<br>
<b>Automatic Memory Management –</b> Java uses garbage collection to handle memory cleanup automatically.
<br>
<br>

<h2 id="h21" >Common Uses</h2>

<li>
<b>Web applications</b> (e.g., Spring Framework)<br>
<b>Android app development</b><br>
<b>Enterprise software</b><br>
<b>Scientific computing</b><br>
<b>Big data technologies</b> (like Hadoop)<br>
<b>Financial services and banking systems</b>
</li>
<br>
`

let h1=document.getElementById("h1");
let para1=document.getElementById("para1");
let image=document.getElementById("img1");
let nav=document.getElementById("nav");


//styling phase
h1.style.textAlign="center";
h1.style.color="white";
h1.style.backgroundColor="black";
h1.style.fontSize="20px" ;
h2.style.color="white";
h2.style.backgroundColor="black";
h21.style.color="white";
h21.style.backgroundColor="black";
para1.style.fontSize="18px";
h1.style.color="blue";
img1.style.width="500px";
img1.style.height="680px";
img1.style.display="block";
body.style.border="2px solid";
nav.style.display="flex";
nav.style.padding="10px 20px";
nav.style.backgroundColor="black";
nav.style.color="white";

const navbar=document.createElement("nav");
const home=document.createElement("a");
home.textContent="home";
home.href="#h";
home.style.marginRight="20px";

const about=document.createElement("a");
home.textContent="about";
home.href="#a";
home.style.marginRight="20px";

const content=document.createElement("a");
home.textContent="content";
home.href="#c";
home.style.marginRight="20px";
navbar.style.justifyContent="space-between";
navbar.appendChild("home");
navbar.appendChild("about");
navbar.appendChild("content");
navbar.style.display = "flex";