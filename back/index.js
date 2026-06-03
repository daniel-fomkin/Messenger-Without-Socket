const express = require("express");
const env = require("dotenv").config();

const app = express();

app.get("/", (req, res) =>{
    res.end("All good!");
})

app.listen(process.env.PORT, () => console.log("Server is listen on port " + process.env.PORT))