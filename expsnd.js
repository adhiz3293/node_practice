const express=require("express")
const path=require("path")

const eg=express()

eg.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"base.html"))
})

const PORT =process.env.PORT || 3001

eg.listen(PORT,()=>{
    console.log(`running in ${PORT}`)
})