const express = require("express");
const ejs = require("ejs");

const app = express();

app.set("view engine", "ejs");
app.set("views", "./app/views");

app.use(express.static("public"));

const homeRoute = require("./app/routes/homeRoute");
app.use(homeRoute);

const port = 3009;

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
