const express=require("express")
const app=express()
const jwt=require("jsonwebtoken")

app.use(express.json())
const db=require("./db.js")

let secret_key="i_am_manivardhan"



app.get("/getusers",(req,res)=>{


    // let user=jwt.decode(req.headers.authorization.split(" ")[1])
    let user=jwt.verify("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwibmFtZSI6Im1hbml2YXJkaGFuIiwicm9sZSI6ImZ1bGxzdGFja19kZXZlbG9wZXIiLCJpYXQiOjE3NDA0NzQ0MTB9.VlwpUxCmhW22J9mQLs4qMSJ-42Vl1ukTPvg56HbBhBo",secret_key)
console.log(user)
   if (user.role=="fullstack_developer"){

    let sql=`select * from users`

    db.query(sql,(err,info)=>{

        err?res.send(err):info.length>0?res.send(info):res.send("no data available")
    })
   }
   else{
    res.send("you are not authorized")
   }





})

// let user=jwt.verify("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30",secret_key)
// let user=jwt.verify("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwibmFtZSI6Im1hbml2YXJkaGFuIiwicm9sZSI6ImZ1bGxzdGFja19kZXZlbG9wZXIiLCJpYXQiOjE3NDA0NzQ0MTB9.VlwpUxCmhW22J9mQLs4qMSJ-42Vl1ukTPvg56HbBhBo",secret_key)

//  console.log(user);
 






app.listen(3000,(err)=>{
    err?console.log(err):console.log("server is running");
    ;
    
})