const express = require("express");
const app = express();
const database = require("mysql2");
const PORT = 3009;
const cors = require('cors');

app.use(cors());
app.use(express.json());

const db = database.createConnection({
    host: "localhost",
    user: "root",
    password: "nisse",
    database: "webshoppen"
}).promise();


app.get("/products", async (req, res) => {
  db.query("SELECT * FROM products", (err, data) => {
        res.send(data);
    });
});

app.get("/products/async", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM products");
    res.json(rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Kunde inte hämta produkter" });
  }
});

app.get("/products/:id", async (req, res) => {
  
    if (isNaN(Number(req.params.id))) {
        return res.status(400).json({ error: "id måste vara ett tal" });
    }

    try {
    const [rows] = await db.query(
      "SELECT * FROM products WHERE product_id = ?",
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Produkten hittades inte" });
    }

    

    res.json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Serverfel" });
  }
});

app.listen(PORT);