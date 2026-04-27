const products = require("../models/product.model");

let id = 1;

// CREATE
exports.createProduct = (req, res, next) => {
  try {
    const { name, price, description, category, stock } = req.body;

    const newProduct = {
      id: id++,
      name,
      price,
      description,
      category,
      stock,
      createdAt: new Date()
    };

    products.push(newProduct);

    res.status(201).json(newProduct);
  } catch (err) {
    next(err);
  }
};

// GET ALL
exports.getProducts = (req, res, next) => {
  try {
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
};

// GET ONE
exports.getProductById = (req, res, next) => {
  try {
    const product = products.find(p => p.id == req.params.id);

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
};

// UPDATE
exports.updateProduct = (req, res, next) => {
  try {
    const product = products.find(p => p.id == req.params.id);

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    Object.assign(product, req.body);

    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
};

// DELETE
exports.deleteProduct = (req, res, next) => {
  try {
    const index = products.findIndex(p => p.id == req.params.id);

    if (index === -1) {
      return res.status(404).json({ error: "Product not found" });
    }

    products.splice(index, 1);

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};