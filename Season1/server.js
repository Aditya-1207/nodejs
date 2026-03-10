const http =  require("http");

const server = http.createServer(function (req, res) {
    res.end("Welcome to the node Server!")
});

server.listen(8888);