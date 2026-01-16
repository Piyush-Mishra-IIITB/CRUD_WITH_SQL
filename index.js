const express = require("express");
const app = express();
const port = 8080;
const { v4: uuidv4 } = require("uuid");

const path = require("path"); 
const methodOverride = require('method-override');
app.use(methodOverride('_method'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");
const { getRandomValues } = require("crypto");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "test",
  password: "@Java@321",
});

let q = "insert into user(id,username,email,password) values ?";
let data = [];

let getRandom = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};

for (let i = 1; i < 100; i++) {
  data.push(getRandom());
}

/*
connection.query(q, [data], (err, res) => {
  if (err) throw err;
  console.log("Inserted rows:", res.affectedRows);
});
connection.end();
*/

app.listen(port, () => {
  console.log("server is running ");
});
app.get("/", (req, res) => {
    let q="SELECT count(*) FROM user";

    connection.query(q, (err, users) => {
    if (err) throw err;
    res.render("show", { users });
  });
});
app.get("/user",(req,res)=>{
 let q="SELECT * FROM user";
 connection.query(q,(err,result)=>{
    res.render("all",{result});
 });
});

app.get("/user/:id/edit",(req,res)=>{
    let {id}=req.params;
   let q = `select * from user where id='${id}'`;
    connection.query(q,[id],(err,result)=>{
   if(err) throw err;
   res.render("edit",{userresult:result[0]});
    });
});
app.patch("/user/:id",(req,res)=>{
let {id}=req.params;
let {username}=req.body;
let q=`UPDATE user SET username='${username}' where id='${id}'`;
connection.query(q,(err,result)=>{
    if(err)throw err;
    res.redirect("/user");
});
});
app.get("/user/new",(req,res)=>{
    res.render("new");
});
app.post("/user", (req, res) => {
  let { username, email, password } = req.body;
  let id = uuidv4();
  let q = "INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)";
  connection.query(q, [id, username, email, password], (err, result) => {
    if (err) throw err;
    res.redirect("/");
  });
});

app.listen(port, () => {
  console.log(`✅ server is running on http://localhost:${port}`);
});
