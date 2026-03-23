const http = require('http');
http.createServer((req, res) => {
    res.end('Hello its me Devops');
}).listen(3000);