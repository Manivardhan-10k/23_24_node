const express = require("express");
const multer = require("multer");
const app = express();
const connection=require("./db.js")

app.use(express.json());

const my_storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + file.originalname); //15789795
  }

});

const upload = multer({ storage: my_storage });

app.post("/upload", upload.single("file"), (req, res) => {
  if (req.file.mimetype !== "image/png") {
    res.status(400).send("invalid format only png is supported");
  } else if (req.file.size > 5 * 1024 * 1024) {
    res.status(400).send("file too large max size is 5MB");
  } else {
      const name=req.body.name 
      const filename=req.file.originalname
      const filepath=req.file.path
      console.log(req.file,name)

      let sql=`insert into files(file_name,file_path,name) values(?,?,?)`

      connection.query(sql,[filename,filepath,name],(err,result)=>{
        if (err){
            res.status(400).send("error storing data in DB")
        }else{
            res.status(200).send("data is stored successfully")
        }
      })
    // res.send("file uploaded successfully");
  }

  // console.log(req.file)
});

app.get("/getfiles",(req,res)=>{

    let sql=`select * from files`
connection.query(sql,(err,result)=>{

    if(err){
        res.send(err)
    }else{

        res.json(
            result.map((file)=>{
                return __dirname+file.file_path
            })

        )
    }
})

})

app.listen(3000, (err) => {
  err ? console.log(err) : console.log("server is started");
});
