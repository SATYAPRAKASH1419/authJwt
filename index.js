const express = require("express")
const app = express()
app.use(express.json())
const port=3000

const notes=[]
app.post("/notes",(req,res)=>{
    const note=req.body.note;
    notes.push(note)
    res.json({message:"Done"})
})

app.get("/notes",(req,res)=>{
    res.json({
        notes
    })
})

app.get("/",(req,res)=>{
    res.sendFile("C:\\Users\\satya\\Desktop\\DevBoost\\authAndJwt\\index.html")
})
app.listen(port)