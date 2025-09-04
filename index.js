const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.json());

// Initial product list (in-memory, no DB yet)
let products = [
  { id: 1, name: "Gaming Laptop", details: "High performance laptop", price: 1500 },
  { id: 2, name: "Smartphone", details: "Latest model with great camera", price: 800 },
  { id: 3, name: "Headphones", details: "Noise cancelling wireless headphones", price: 200 },
  { id: 4, name: "Mechanical Keyboard", details: "RGB backlit keyboard", price: 120 },
];

// ✅ Routes

// Get all products (with optional filters)
app.get("/products", (req, res) => {
  let filtered = [...products];

  // Filter by minPrice and maxPrice
  if (req.query.minPrice) {
    filtered = filtered.filter((p) => p.price >= parseFloat(req.query.minPrice));
  }
  if (req.query.maxPrice) {
    filtered = filtered.filter((p) => p.price <= parseFloat(req.query.maxPrice));
  }

  // Filter by name (case-insensitive search)
  if (req.query.name) {
    filtered = filtered.filter((p) =>
      p.name.toLowerCase().includes(req.query.name.toLowerCase())
    );
  }

  res.json(filtered);
});

// Get single product by ID
app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id == req.params.id);
  product ? res.json(product) : res.status(404).json({ error: "Product not found" });
});

// Add new product (auto-increment ID)
app.post("/products", (req, res) => {
  const newProduct = req.body;
  newProduct.id = products.length ? products[products.length - 1].id + 1 : 1;
  products.push(newProduct);
  res.status(201).json({ message: "Product added", product: newProduct });
});

// Update product
app.put("/products/:id", (req, res) => {
  const index = products.findIndex((p) => p.id == req.params.id);
  if (index !== -1) {
    products[index] = { ...products[index], ...req.body, id: products[index].id };
    res.json({ message: "Product updated", updated: products[index] });
  } else {
    res.status(404).json({ error: "Product not found" });
  }
});

// Delete product
app.delete("/products/:id", (req, res) => {
  const index = products.findIndex((p) => p.id == req.params.id);
  if (index !== -1) {
    const deleted = products.splice(index, 1);
    res.json({ message: "Product deleted", deleted: deleted[0] });
  } else {
    res.status(404).json({ error: "Product not found" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 API running at http://localhost:${PORT}`);
});
