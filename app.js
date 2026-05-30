/** @format */

const express = require("express");
const app = express();
require("dotenv").config();
require("./database/connection")

app.get("/", (req, res) => {
	res.json({
		name: "rohit",
		surname: "maharjan",
	});
});

app.get("/about", (req, res) => {
	res.send("this is about page");
});

app.get("/contact", (req, res) => {
	res.send("this is contact page");
});

app.post("/register", (req, res) => {
	res.json({
		status: "you have been register ok",
	});
});
 app.post("/signup", (req, res) => {
    res.json({
         statu:'u have been signed',
     })
 })
app.listen("3000", () => {
	console.log("server is ready to start runnings");
});
