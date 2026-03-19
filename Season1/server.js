const http =  require("http");

const server = http.createServer(function (req, res) {
    if(req.url === "/getResponseFromSpace") {
        return res.end("Aliens are coming!");
    }
    return res.end("Welcome to the node Server!")
});

server.listen(8888);