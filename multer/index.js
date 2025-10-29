const express = require("express");
const multer = require("multer");
const path=require("path")
const fs=require("fs")

const app = express();
app.use(express.json());


const folder_path=path.join(__dirname+"/uploads")
console.log(folder_path)

const exists=fs.existsSync(folder_path)
if (!exists){
    fs.mkdirSync(folder_path,{recursive:true})
}
console.log(folder_path)


const my_storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "./uploads"); 
    },

    filename: function (req, file, cb) {
        cb(null,file.originalname); 
    }
});

const upload = multer({ storage: my_storage });


app.post("/upload", upload.single("file"), (req, res) => {
    res.send("File uploaded successfully");
});

app.listen(3000, (err) => {
    err ? console.log(err) : console.log("Server started on port 3000");
});
