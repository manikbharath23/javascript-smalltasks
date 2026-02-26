// function reg(task){
//     setTimeout(()=>{
//         console.log("success full reg");
//         task()
//     },3000)
// }

// function login(task){
//     setTimeout(()=>{
//         console.log("login");
//         task()
//     },3000)
// }

// function home(task){
//     setTimeout(()=>{
//         console.log("home");
//     })
// }

// reg(login)










function reg(){
    return new Promise((res,reg)=>{
        setTimeout(()=>{
            res("regissuccessfull");
            // task()
        },3000)
    })
}

function login(){
    return new Promise((res,reg)=>{
        setTimeout(()=>{
            res("loginissuccessfull");
        },3000)
    })
}

reg()
.then((msg)=>{
 console.log(msg);
 return login()
})

.then((msg1)=>{
     console.log(msg1);
})

.catch(()=>{
       console.log("invalid input");
}) 