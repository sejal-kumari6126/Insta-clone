const express = require ('express');
const app = express();
const PORT = 3000;
const cors = require('cors');
app.use(cors());
const data= require('./data.js');
app.get("/",(req,res)=>{
    res.json(data);
});
app.get("/about",(req,res)=>{
    res.json("About Page");
})
app.listen(PORT, ()=>{
    console.log("Server is running on : "+PORT);
})