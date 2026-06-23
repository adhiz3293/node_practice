const express=require("express")
const app=express()
const cors=require("cors")

app.use(cors()); 
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

const dataarray=[]

app.post("/data",(req,res)=>{
// const { name } = req.body
// dataarray.push(name)
dataarray.push(req.body)
res.json("success")
})

app.get("/getdata",(req,res)=>{
    res.json(dataarray)
})

const PORT=process.env.PORT || 3001
app.listen(PORT)