const http= require("http")

const server=http.createServer((req,res)=>{
    // console.log(req)
    if (req.method==="POST"){
        let body=""
        req.on("data",(chunk)=>{
          body+= chunk.toString()
          res.write(`<h1>Hello world</h1>`)
          res.end()
        })

        req.on("end",()=>{
            console.log("finished reading")
        })
    }
    if (req.method=="GET"){
        console.log(req)
        res.write(`<html><body><p>response from server</p></body></html>`)
        res.end()
    }

})
server.listen(3003,()=>{
console.log(`server has started at 3003`)
})

