const express = require("express");
const port = 3000;
const db = require("./config/db/db");
const BookStore = require("./models/bookModel");
const bodyParser = require("body-parser");

const server = express();
db();

server.set("view engine", "ejs");
server.use(bodyParser.urlencoded());
server.use(express.static("public"));

server.get("/", (req, res) => {
    res.render("index");
});

server.get("/view", async (req, res) => {
    try {
        let books = await BookStore.find();
        res.render("view", { books });
    } catch (err) {
        console.log("Err");
        res.render("error");
    }
});

server.get("/edit-book/:id", async (req, res) => {
    try {
        let { id } = req.params;
        let book = await BookStore.findById(id);
        res.render("edit", { book });
    } catch (err) {
        console.log("Err", err);
        res.render("error");
    }
});

server.get("/delete-book/:id", async (req, res) => {
    try {
        let { id } = req.params;
        await BookStore.findByIdAndDelete(id);
        res.redirect("/view");
    } catch (err) {
        console.log("Err", err);
        res.render("error");
    }
});

server.get("/view-book/:id", async (req, res) => {
    try {
        let { id } = req.params;
        let book = await BookStore.findById(id);
        res.render("single-book", { book });
    } catch (err) {
        console.log("Err", err);
        res.render("error");
    }
});

server.post("/add-book", async (req, res) => {
    try {
        let bookStore = await BookStore.create({
            title: req.body.title,
            author: req.body.author,
            price: req.body.price,
            description: req.body.description,
        });
        res.redirect("/view");
    } catch (err) {
        console.log("Err", err);
        res.render("error");
    }
});

server.post("/update-book", async (req, res) => {
    try {
        await BookStore.findByIdAndUpdate(req.body.id, req.body);
        res.redirect("/view");
    } catch (err) {
        console.log("Err", err);
        res.render("error");
    }
});

server.listen(port, (err) => {
    if (!err) {
        console.log("Server running on port:", port);
    }
});
