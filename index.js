const express = require("express");
require("dotenv").config();

const drinksRoutes = require("./router/drinks.routes");
const animalsRoutes = require("./router/animals.routes");
const fruitsRoutes = require("./router/fruits.routes");

const app = express();


app.use(express.json());

app.use("/drinks", drinksRoutes);
app.use("/animals", animalsRoutes);
app.use("/fruits", fruitsRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Server running `);
});
