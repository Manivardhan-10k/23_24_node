const express=require("express")
const app=express()
app.use(express.json())
const transport=require("./Mail/mail.js")


app.post("/sendemail",(req,res)=>{

    let reciever=req.body.mail 
    let content=req.body.data
    console.log(reciever,content);
    
    let mailoptions={
        from:"manivardhan.10000@gmail.com",
        to:reciever,
        text:content
    }

    transport.sendMail(mailoptions,(err,info)=>{
        if(err){
            res.send(err)
        }else{
            res.send(info)
        }
    })

})

app.get("/getotp",(req,res)=>{
    let otp=""
    for (i=0;i<6;i++){
        let n= Math.floor(Math.random()*10)
        otp+=n
    }

res.send(otp)

})

app.listen(3000,(err)=>{
    err?console.log(err):console.log('server is started')

})