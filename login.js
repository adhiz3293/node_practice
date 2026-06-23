const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const email_db="adhi@gmail.com"
const pswd_db="navami"

app.post("/login",(req,res)=>{
const {username , password}=req.body
 console.log(req.body)
if(username == email_db && password === pswd_db){
    res.sendFile("<h1> success</h1>")
}
else{
    res.send("<h1>Not Found</h1>")
}
})

app.use(express.static("viewslog"));  


// postman checker 

const user_data=[
    {name:"adhi",password:"adh",id:1},
    {name:"navami",password:"nav",id:2},
    {name:"vybave",password:"vyb",id:3}
]

// app.get("/user",(req,res)=>{
// res.json(user_data)
// })

app.post("/user/:id",(req,res)=>{
    const filterId=parseInt(req.params.id)
    console.log(req.params)
    const filterdata=user_data.filter((data)=>data.id === filterId)
    res.json(filterdata[0].name)
})

// retriving the data
// app.post("/profile",(req,res)=>{
//     res.json(req.body.name)
// })

// app.post("/post/:id",(req,res)=>{
//     const userID=parseInt(req.params.id)
//     res.json(userID)
// })


// query

app.post("/profile",(req,res)=>{
    const convertid=parseInt(req.query.id)
    const cleandata=user_data.filter((data)=>{
        if(convertid){
              data.id === convertid
               res.json(cleandata)
            }
            else{
              return data
            }
})
})

// nonavailable
app.use((req, res) => {
    res.status(404).json("no route available");
});

app.listen(3001, () => console.log("running..."));
