const http=require('http')
const arg=process.argv;
console.log(arg[2])
http.createServer((res,resq)=>{
    resq.write('testing input from cmd')
    resq.end();
}).listen(2023)