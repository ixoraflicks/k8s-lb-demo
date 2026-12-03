const http = require('http');
const os = require('os');

const server = http.createServer((req, res) => {
  // CPU burn loop on /stress to trigger Horizontal Pod Autoscaler
  if (req.url === '/stress') {
    const end = Date.now() + 500;
    while (Date.now() < end) { Math.sqrt(Math.random()); }
  }
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    status: 'OK',
    pod_hostname: os.hostname(),
    timestamp: new Date().toISOString()
  }));
});

server.listen(3000, () => console.log('Listening on port 3000'));