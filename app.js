const express = require("express");
const app = express();

const productRoutes = require("./routes/product.routes");
const errorHandler = require("./utils/errorHandler");

app.use(express.json());

app.use("/products", productRoutes);

// ENG OXIRIDA bo'lishi shart
app.use(errorHandler);

module.exports = app;