const fs=require('http');
fs.createServer((req,res)=>{
    res.end("<h1>Shekhar Sharma Server 3</h1>")
}).listen(5000);