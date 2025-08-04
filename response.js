const http=require('http')
http.createServer((req,resp)=>{
    resp.setHeader("Content-Type","text/html")
    resp.write(`
        <html>
        <header></header>
        <body>
        <h1> Shekhar SHram</h1></body>
        </html>`) 
    resp.end()
    process.exit();
}).listen(1010)