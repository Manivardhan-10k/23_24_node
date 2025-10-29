const mysql=require("mysql2")



const connection=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"mani@123",
    database:"23r_node",

})


connection.connect((err)=>{
    if(err){
        console.log("failed to connect")
    }else{
        console.log("connected successfully")
    }

})


module.exports=connection

