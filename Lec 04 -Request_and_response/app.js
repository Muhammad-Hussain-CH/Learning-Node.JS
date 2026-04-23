const http=require('http');

function requestListener(req,res){
console.log('Request received'); 
console.log(req.method, req.url,req.headers);
res.setHeader('Content-Type', 'text/html');
res.write('<html><body>');
res.write('<h1>Server is running</h1>');
res.write('</body></html>');
res.end();
}


const server=http.createServer(requestListener);

server.listen(3000, () => {
console.log('Server is listening on http://localhost:3000');
});