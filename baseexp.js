// /basic import of express

// const val=require("./utils")
// const {logger}=require("./utils")
// console.log(val.message)
// console.log(logger())


const express=require("express")

const app=express()

app.get("/",(req,res)=>{
    res.send("home")
})

app.get("/about",(req,res)=>{
    res.json("<h1>Adhi</h1>")
})

app.get("*",(req,res)=>{
    res.status()
    res.send("<h1>Not found </h1>")
})

const PORT=process.env.PORT || 3001;

app.listen(PORT,()=>{
    console.log(`server listen to ${PORT}`)
})