const express = require("express");
const app = express();
const port = 8080;
const path = require("path");

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
  {
    username: "Upam kumar",
    content: "I love Money more Money!"
  },
  {
    username: "Prince kumar",
    content: "I love Money with parents!"
  }
];

// show all posts
app.get("/posts", (req, res) => {
  res.render("index", { posts });
});

// show new post form
app.get("/posts/new", (req, res) => {
  res.render("new");   // ⚠️ yahin sirf "new"
});

// handle form submit
app.post("/posts", (req, res) => {
  const { username, content } = req.body;
  posts.push({ username, content });
  res.redirect("/posts");   // video ke baad ye step
});

app.listen(port, () => {
  console.log("listening to port : 8080");
});
