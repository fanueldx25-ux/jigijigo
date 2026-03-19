// Load the built-in 'http' module from Node.js
const http = require('http');

// Define the server logic
const server = http.createServer((req, res) => {
  res.statusCode = 200; // Success code
  res.setHeader('Content-Type', 'text/plain');
  res.end('Welcome to the RIXITY Backend!');
});

// Tell the server to listen on Port 3000
server.listen(3000, '127.0.0.1', () => {
  console.log('Server running at http://127.0.0.1:3000/');
  console.log('Press Ctrl + C to stop the server');
});