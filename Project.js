const http=require('http')
const fs=require('fs')
http.createServer((req,resp)=>{
    fs.readFile('html/ai.html','utf-8',(err,data)=>{
        if(err){
            resp.writeHead(500,{'Content-Type':'text/html'})
            resp.write("Internal Error he");
            resp.end()
        }
        resp.writeHead(200,{'Content-Type':'text/html'})
        resp.write(data)
        resp.end();
    })
}).listen(2000)