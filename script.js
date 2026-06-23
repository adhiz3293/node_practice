// const fs=require("fs")
// const path=require('path')
// fs.mkdir(path.join(__dirname,"api"),{},(err)=>{
//     if(err){
//         throw err;
//     }
// })
// const user="Adithyan"
// fs.writeFile(path.join(__dirname,"api","api.txt"),`usernames is ${user}`,(err)=>{
//     if(err){
//      throw err
//     }/
// })

// fs.mkdir(path.join(__dirname,"api2"),(err)=>{
//     if(err){
//         throw err
//     }
// })

// const usernames="Adhi"
// fs.writeFile(path.join(__dirname,"api2","api.txt"),`user is ${usernames}`,(err)=>{
//     if(err){
//         throw err
//     }
// })

// using emitter

// const EventEmitter=require("events")

// const emitter=new EventEmitter()

// emitter.on("message",(data)=>{
//     console.log(data.txt)
// })
// // firing event
// emitter.emit("message",{txt:'logged in'})



// workout question
// Q1 : Create a Basic HTTP Server

const http=require("http")
const fs=require("fs")
const path=require("path")
const { error } = require("console")
const EventEmitter = require("events")
const { text } = require("stream/consumers")
// const app=http.createServer((req,res)=>{
//     if(req.url==="/"){
//         res.writeHead(200,{"content-type":'application/json'})
//         res.end("Welcome to Node.js");
//     }
//     else if(req.url === "/about"){
//         res.writeHead(200,{"content-type":'application/json'})
//         res.end("this is about page")
//     }
// })

// const PORT=process.env.PORT || 5000
// app.listen(PORT)

// Read a Text File (fs)
// Write a script that reads data.txt and prints the content in the console.
// fs.readFile(path.join(__dirname,"api","api.txt"),"utf8",(err,data)=>{
//     if (err){
//    throw err
//     }
//     else
//         console.log(data)
// })


// Write to a File (fs)

// Create a file output.txt and write the text:
// "Learning Node.js is fun!"

// fs.writeFile("output.txt", "Learning Node.js is fun!", (err) => {
//     if (err) {
//         console.log("Error writing file:", err);
//     } else {
//         console.log("File created and text written successfully!");
//     }
// });

// appending files

// fs.appendFile("output.txt","Good learning",(err)=>{
//     if(err){
//         throw err
//     }
// })

//deleting  

// fs.unlink("load.txt",(err)=>{
//     if(err){
//         throw err
//     }
// })

// folder creation

// fs.mkdir(path.join(__dirname,"/logo"),{},(err)=>{
//     if(err){
//         throw err
//     }
//     else{
//         console.log("file directory created")
//     }
// })

// 7️⃣ Path Module

// Create a script that prints:

// Filename

// Directory name


// console.log("Filename:", path.basename(__filename));
// console.log("Directory Name:", __dirname);
// console.log("Extension:", path.extname(__filename));


// Create a file user.json and write JSON: { "name": "Adhi", "age": 22 }


// const userData = {
//     name: "Adhi",
//     age: 22
// };

// // Convert JS object → JSON string
// const jsonString = JSON.stringify(userData, null, 2);

// fs.writeFile("user.json", jsonString, (err) => {
//     if (err) {
//         console.log("Error writing file:", err);
//     } else {
//         console.log("user.json created successfully!");
//     }
// });

// const currentID=Date.now()

// fs.appendFile("output.txt","\n"+ currentID,(err)=>{
//     if(err){
//         console.log(err)
//     }
//     else{
//         console.log("Created")
//     }
// })
//
// const operation = process.argv[2]
// const num1 = Number(process.argv[3])
// const num2 = Number(process.argv[4])

// if (!operation || isNaN(num1) || isNaN(num2)) {
//     console.log("wont work")
// }

// switch (operation) {
//     case "add":
//         result = num1 + num2
//         break;
//     case "sub":
//         result = num1 - num2
//         break;
//     default:
//         console.log("Invalid operation!");
//         process.exit();
// }
// console.log(`Result: ${result}`);

// Using only http module: 
// GET /users → return JSON list POST /users → accept user data and store in a file

const jsonlist=[]
