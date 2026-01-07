import express from "express";
import http from "http";

const app = express();

const server = http.createServer(app);

app.get("/", (req, res) => {
    res.send("<h1> hello world </h1>");
})

app.listen(3000, () => {
    console.log(`Server is running at port 3000`);
})