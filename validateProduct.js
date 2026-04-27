module.exports = (req, res, next) => {
  const { name, price, description, category, stock } = req.body;

  if (!name || typeof name !== "string") {
    return res.status(400).json({ error: "Name is required" });
  }

  if (price == null || typeof price !== "number" || price <= 0) {
    return res.status(400).json({ error: "Price must be positive number" });
  }

  if (!description || typeof description !== "string") {
    return res.status(400).json({ error: "Description is required" });
  }

  if (!category || typeof category !== "string") {
    return res.status(400).json({ error: "Category is required" });
  }

  if (stock == null || typeof stock !== "number" || stock < 0) {
    return res.status(400).json({ error: "Stock must be non-negative number" });
  }

  next();
};