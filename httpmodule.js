// const http = require("http");
// const path=require("path")
// const fs=require("fs")
// http.createServer((req, res) => {
//     res.write("Im learning node js");
//     res.end();
//     console.log(req.url)
// }).listen(3001, () => {
//     console.log("this is running");
// });


// cleaning method

// http.createServer((req, res) => {
//     res.write("Im learning 
// node js");
//     res.end();
//     console.log(req.url)
// })

// const PORT=process.env.PORT || "3001"
// Server.listen(PORT,()=>{
//     console.log(`running on ${PORT}`)
// })

// defining content type 

// const server=http.createServer((req,res)=>{
// res.writeHead(200,{"content-type":"text/html"})
// res.end("<h1>Hello</h1>")
// console.log(req.url)
// })

// const PORT = process.env.PORT || 3001;
// server.listen(PORT,()=>{
//     console.log(`running in port ${PORT}`)
// })


// reading files
const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {

    if (req.url === "/") {
        fs.readFile(path.join(__dirname, "welcome.html"), "utf8", (err, data) => {
            if (err) {
                throw err;
            }

            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        });
    }

    else if (req.url === "/about") {
        fs.readFile(path.join(__dirname, "about.html"), "utf8", (err, data) => {
            if (err) {
                throw err;
            }

            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        });
    }

    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 Page Not Found</h1>");
    }

});

const PORT = 3001;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

