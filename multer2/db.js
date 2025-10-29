const mysql=require("mysql2")


const connection=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"mani@123",
    database:"23r_node"
})

connection.connect((err,info)=>{
    err?console.log(err):console.log("DB connected successfully");
    ;
    
})

module.exports=connection