const connection = require("./db.js");
const express = require("express");

const app = express();
app.use(express.json());

// const sql=`create table movies (name varchar(50), hero varchar(30), collections int, duration varchar(10))`

// connection.query(sql,(err,res)=>{
//     if(err){
//         console.log("falied to execute")
//     }else{
//         console.log("successfully executed",res);

//     }
// })

app.get("/getusers", (req, res) => {
  let sql = "select * from users";
  connection.query(sql, (err, result) => {
    if (err) {
      res.send("failed to get users");
    } else {
      res.send(result);
    }
  });
});

app.post("/checkemail", (req, res) => {
  let user_email = req.body.email;

  console.log(user_email);

  let sql = ` select * from users where email='${user_email}';`;

  connection.query(sql, (err, result) => {
    if (err) {
      res.send("error");
    } else {
      if (result.length > 0) {
        res.send("email already taken");
      } else {
        res.send("email is available");
      }
    }
  });
});

app.post("/login", (req, res) => {
  let user_email = req.body.email;
  let sql = `select * from users where email='${user_email}'`;
  connection.query(sql, (err, result) => {
    if (err) {
      console.log(err);
    } else {
      if(result.length>0){
        res.send("login successful")
      }else{
        res.send("invalid credentials")
      }
    }
  });
});

app.listen(3000, (err) => {
  if (err) {
    console.log("error");
  } else {
    console.log("server is running");
  }
});
