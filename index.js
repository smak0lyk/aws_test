const http = require('http');

const PORT = 3000;

const getTime = () => new Date().toISOString();

const server = http.createServer((req, res) => {
  const { method, url } = req;
  console.log(`[${getTime()}] ${method} ${url}`);

  if (url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', uptime: process.uptime().toFixed(1) + 's' }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Hello from Docker on AWS EC2!');
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});
