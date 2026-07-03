const express = require("express");
const http = require("http");

const app = express();
const server = http.createServer(app);


app.all("/",(req,res)=>res.send("Listening"));

server.listen(5000,()=>console.log("server listening on PORT:5000"));