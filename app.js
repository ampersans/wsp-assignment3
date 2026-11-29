require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const methodOverride = require("method-override");
const connectDB = require("./config/database");
const equiproutes = require("./routes/equiproutes");

const app = express();


app.set('view engine', "ejs");
app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                ...helmet.contentSecurityPolicy.getDefaultDirectives(),
                "script-src": ["'self'", "https://cdn.jsdelivr.net"],
            },
        },
    })
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(methodOverride("_method"));
app.use(express.static("public"));



app.get("/", (req, res) => {
    res.render("home", { title: "Home" });
});

app.use("/equipment", equiproutes);

app.use((req, res) => {
    res.status(404).render("404", { title: "Page Not Found" });
});

app.use((error, req, res, next) => {
    console.error(error);
    res.status(500).render('error', {
        title: "Error",
        message: "Something went wrong. Please try again."
    });
});

const PORT = process.env.PORT || 3000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`MSR Music Rentals running on port ${PORT}`);
        });
    })
    .catch(() => {
        console.error("Server was not started because the database connection failed.");
        process.exit(1);
    });
