// getting an elements
let id=document.getElementById("inp1")
let name1=document.getElementById("inp2")
let salary=document.getElementById("inp3")
let role=document.getElementById("inp4")
// console.log(id,name1,salary,role);
let form=document.querySelector('form')
// console.log(form);
let tabel=document.querySelector('table')
// console.log(tabel);

form.addEventListener("click",(e)=>{
    // console.log(e.target);
    e.preventDefault()
    if(e.target.innerText=='add'){
        alert('data is going to be added')
        if(id.value!='' && name1.value!="" && salary.value!="" && role.value!=""){
            tabel.innerHTML+=`<tr>
                              <th>${id.value}</th>
                              <th>${name1.value}</th>
                              <th>${salary.value}</th>
                              <th>${role.value}</th>
                              <th><button>Edit</button></th>
                              <th><button>Delete</button></th>
                              </tr>
            `
        }
        id.value=''
        name1.value=''
        salary.value=''
        role.value=''
    }
    // else if(e.target.innerText=='Edit'){
    //     role.value=e.target.parentElement.previousElementSibling.innerText;
    //     salary.value=e.target.parentElement.previousElementSibling.previousElementSibling.innerText;
    //     name1.value=e.target.parentElement.previousElementSibling.previousElementSibling.previousElementSibling.innerText;
    //     id.value=e.target.parentElement.previousElementSibling.previousElementSibling.previousElementSibling.previousElementSibling.innerText;

    //     e.target.innerText='Update'
    // }

    // else if(e.target.innerText=='Update'){
    //     e.target.parentElement.previousElementSibling.innerText=role.value
    //     e.target.parentElement.previousElementSibling.previousElementSibling.innerText=salary.value;
    //     e.target.parentElement.previousElementSibling.previousElementSibling.previousElementSibling.innerText=name1.value;
    //     e.target.parentElement.previousElementSibling.previousElementSibling.previousElementSibling.previousElementSibling.innerText=id.value;

    //     e.target.innerText='Edit'
    //     id.value=''
    //     name1.value=''
    //     salary.value=''
    //     role.value=''
    // }
    // else if(e.target.innerText=='Delete'){
    //     e.target.parentElement.parentElement.remove()
    // }
})