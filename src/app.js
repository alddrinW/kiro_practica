const express = require("express");
const cloudRouter = require("./routes/cloud");

const app = express();

app.use(express.json());

app.use("/api/cloud", cloudRouter);

module.exports = app;
