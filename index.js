let express = require('express');
let app = express();
let path = require("path");    
let bodyParser = require("body-parser");
let session = require("express-session");
const port = process.env.PORT || 3000;


// Body Parser middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Sets ejs as the viewer
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Allows me to use .env files
require('dotenv').config();

// Creates a session as a middleware
app.use(session({
    secret: process.env.SESSION_SECRET || "test_secret",
    resave: false,
    saveUninitialized: false
}));

app.get("/", (req, res) => {
    res.render("index");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
