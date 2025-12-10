const express = require("express");
const db = require("../config/db");
const route = express.Router();

// get all coffee
route.get("/", async (req, res) => {
  try {
    let { limit, ids } = req.query;

    // Convert limit to number
    limit = Number(limit);

    // ===========================
    // PROCESS IDS
    // ===========================
    let idList = [];

    if (ids) {
      // If comma-separated string → split
      if (typeof ids === "string") {
        idList = ids.split(",").map((i) => i.trim());
      }

      // If array of ids → use directly
      else if (Array.isArray(ids)) {
        idList = ids;
      }
    }

    // ===========================
    // BUILD QUERY
    // ===========================
    let query = "SELECT * FROM coffee";
    const params = [];

    // If we have ids, apply WHERE id IN (...)
    if (idList.length > 0) {
      const placeholders = idList.map((_, i) => `$${i + 1}`).join(",");
      query += ` WHERE id IN (${placeholders})`;
      params.push(...idList);
    }

    // Add limit if > 0
    if (limit > 0) {
      params.push(limit);
      query += ` LIMIT $${params.length}`;
    }

    // ===========================
    // RUN QUERY
    // ===========================
    const result = await db.query(query, params);

    return res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//by id
route.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query("SELECT * FROM coffee WHERE id = $1", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "no product found.." });
    }
    return res.json(result.rows);
  } catch (error) {
    console.error("GET ERROR:", error);
    console.error(error.error);
  }
});
// add coffee
route.post("/", async (req, res) => {
  console.log("POST /coffee hit", req.body);
  try {
    const { name, description, price, icon, category } = req.body;
    const result = await db.query(
      "INSERT INTO coffee (name, description, price, icon, category) VALUES ($1,$2,$3,$4,$5) RETURNING *",
      [name, description, price, icon, category]
    );

    res.status(201).json({ message: "Coffee added", data: result.rows[0] });
  } catch (error) {
    console.error("GET ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

route.put("/", (req, res) => {
  return res.status(400).json({
    message: "Enter id to update product",
  });
});
// update coffee
route.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { name, description, price, icon, category } = req.body;

    const result = await db.query(
      "UPDATE coffee SET name = $1, description = $2, price = $3, icon = $4, category = $5 WHERE id = $6 RETURNING *",
      [name, description, price, icon, category, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json({
      message: "Product updated successfully",
      updatedProduct: result.rows[0],
    });
  } catch (error) {
    console.error("UPDATE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

route.delete("/", (req, res) => {
  return res.status(400).json({
    message: "Enter id to delete product",
  });
});
// delete coffee
route.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      "DELETE FROM coffee WHERE id = $1 RETURNING *",
      [id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ message: "Product not found" });
    }
    return res.status(200).json({
      message: "Product deleted successfully",
      updatedProduct: result.rows[0],
    });
  } catch (error) {
    console.error("DELETE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = route;
