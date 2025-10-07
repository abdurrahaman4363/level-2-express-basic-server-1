const http = require("http");
const port = 5000;
const fs = require("fs");

// creating a server using raw node.js
const server = http.createServer();

//listner
server.on("request", (req, res) => {
  if (req.url === "/read-file" && req.method === "GET") {
    // const readableSteam = fs.createReadStream(__dirname + "./text/read.txt")
    const readableSteam = fs.createReadStream(
      process.cwd() + "./text/read.txt"
    );
    readableSteam.on("data", (buffer) => {
      res.write(buffer);
    });
    readableSteam.on("end", () => {
      res.end("hello server from get");
    });
  }
});

server.listen(port, () => {
  console.log(`server is running on port: ${port}`);
});
