const express = require('express');
const path = require('path')

const dotenv = require('dotenv');
const helmet = require('helmet');
dotenv.config();
const app = express();
app.use(express.json());
app.set("view engine", "ejs");
app.use(express.static("./public"));
app.use(express.urlencoded({ extended: true }));
app.use(helmet());
app.set("views", path.join(__dirname, "views"))
const userRoutes = require("./routes/userRoutes");
app.use("/users", userRoutes);
app.get("/", (_, res) => res.render("home", { title: "Home" }));
const postRoute = require("./routes/postRoute");
app.use("/posts", postRoute)
const HOST = process.env.HOST || "localhost"
const PORT = process.env.PORT || 4000

app.listen(PORT, () =>
    console.log(`Your server is running at http://${HOST}:${PORT}`)
)
const userApi = require("./api/UserApi");
app.use("/api/v1/users", userApi)






