const connection = require("./db.js");
const express = require("express");
const server = express();
const bcrypt = require("bcrypt");

server.use(express.json());

server.get("/", (req, res) => {
  let email = req.body.email;
  let query = `select * from users where email=?`;
  connection.query(query, [email], (err, result) => {
    err ? res.send(err) : res.send(result);
  });
});
server.post("/", (req, res) => {
  let sql = `insert into users(name,email,age) values(?,?,?);`;
  let name = req.body.name;
  let email = req.body.email;
  let age = req.body.age;
  let hashed_email = bcrypt.hashSync(email, 14);

  // console.log(name,email,age)
  connection.query(sql, [name, hashed_email, age], (err, result) => {
    err
      ? res.send("error inserting record", err)
      : res.send("record inserted successfully");
  });
});
server.listen(3000, (err) => {
  err ? console.log(err) : console.log("server is running");
});
