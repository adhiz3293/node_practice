const express=require("express")
const app=express()

app.get("/",Token,(req,res)=>{
    res.send("<h1>Success login</h1>")
    console.log("after middleware used reached here")
})

function Token(req,res,next){
    console.log("middleware used")
    next()
}

const PORT =process.env.PORT || 3001

app.listen(PORT)