const express = require("express");
const app = express()
app.use(express.json())
const notes = []
app.get("/",(req,res)=>{
    res.send("Hello")
})
app.post("/notes",(req,res)=>{
    console.log(req.body)
    notes.push(req.body)
    res.send("note created")
    console.log(notes); 
})
app.get("/notes",(req,res)=>{
    res.send(notes)
})
app.delete("/notes/:index",(req,res)=>{
   delete notes[req.params.index]
   res.send("note deleted succesfully")
})
app.patch("/notes/:index",(req,res)=>{
    notes[req.params.index].discription=req.body.discription
    res.send("notes updated succcessfully")
})
module.exports = app;
