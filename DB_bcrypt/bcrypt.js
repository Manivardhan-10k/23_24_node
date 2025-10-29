const bcrypt=require("bcrypt")

let password="mani@123"

let salt=bcrypt.genSaltSync(10)

let hashed_password=bcrypt.hashSync(password,salt)
let hashed2=bcrypt.hashSync(password,20)
console.log(hashed_password)
console.log(hashed2)


let password2="mani@123"
let is_same=bcrypt.compareSync(password2,hashed_password)
console.log(is_same)


//generate Salt
