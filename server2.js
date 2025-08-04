const http=require("http");
http.createServer((req,resp)=>{
resp.end("Hello Shekhar Sharma");
resp.write("This is ShekharS Sharma")
}).listen(1000);