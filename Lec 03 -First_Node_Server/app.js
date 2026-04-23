const http=require('http');

function requestListener(req,res){
console.log('Request received'); 
console.log(req.method, req.url);
res.writeHead(200, { 'Content-Type': 'text/plain' });
res.end('Server is running');
}


const server=http.createServer(requestListener);

server.listen(3000, () => {
console.log('Server is listening on http://localhost:3000');
});