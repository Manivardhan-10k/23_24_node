let username="manivardhan"
let password="cheppanu"


async function api_call(){
    let data= await fetch("http://localhost:3003",{
        method:"POST",
        body:JSON.stringify({username,password})
    })
    let res=await data 
    console.log(res)

}

api_call()