const http=require('http')
const userData={
    name:'Shekhar',
    age:25,
    email:'shekharnda2@gmail.com'
}
http.createServer((req,resp)=>{
    resp.setHeader('Content-Type','application/json');
    resp.write(JSON.stringify(userData));
    resp.end()
}).listen(2025)