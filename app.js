import http from "http";
import fs from "fs";

const server = http.createServer((req, res) => {
    let path = "./pages";

    if (req.url === "/home") {
        path += "/home.html";
        res.statusCode = 200;
    } else if (req.url === "/contact") {
        path += "/contact.html";
        res.statusCode = 200;
    } else {
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/html");
        res.end("<h1>404 - Page not found</h1>");
        return;
    }

    fs.readFile(path, (err, data) => {
        if (err) {
            res.statusCode = 500;
            res.end("Server error");
        } else {
            res.setHeader("Content-Type", "text/html");
            res.end(data);
        }
    });
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});