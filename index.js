const http = require('http');
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || process.env.HOSTNAME || '0.0.0.0';
http.createServer((req, res) => { res.writeHead(200, {'content-type':'text/plain'}); res.end('eol-fixture-ok\n'); }).listen(port, host);
