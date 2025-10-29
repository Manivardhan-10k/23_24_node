const express=require("express")
const Middleware=require("./middleware.js")

const app=express() 
const port=3000
app.use(express.json())
app.get("/",Middleware.sample_middleware,(req,res)=>{
    res.send("hello from server")
})

app.post("/",(req,res)=>{
    console.log(req.body)
    res.send(req.body)
})

app.listen(port,()=>{
    console.log("server started")
})