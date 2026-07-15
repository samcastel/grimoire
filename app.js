const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const userRouter = require("./routes/user");
const bookRouter = require("./routes/book");
const path = require("path");

app.use(express.json());
app.use("/images", express.static(path.join(__dirname, "images")));

mongoose.connect(process.env.MONGOURI)
  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch((e) => {
                console.error(e);
                console.log('Connexion à MongoDB échouée !')
            });

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  next();
});

app.use("/api/auth", userRouter);
app.use("/api/books", bookRouter);

module.exports = app;

