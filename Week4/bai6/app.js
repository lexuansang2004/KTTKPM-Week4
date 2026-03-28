const http = require('http');

const server = http.createServer((req, res) => {
  res.end('Hello Multi-stage Docker!');
});

server.listen(3006, () => {
  console.log('Running on port 3006');
});