const http=require('http')
http.createServer((req,resp)=>{
    resp.setHeader('Content-Type','text/html');
    resp.write('Hello Shekhar Sharma')
    resp.end()
}).listen(2024)