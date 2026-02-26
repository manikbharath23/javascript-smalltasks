let display=document.getElementById("display")

function calculator(value){
display.value += value
}

function cleardisplay(){
display.value=''
}
function display1(){
display.value=eval(display.value)
}
function display2(){
    if(display2.value==="1+"){
        display2.value="neversettle";
        return ;
    }
    display2.event=eval(display2.value);
}