const db = require("./db.js");

async function initDB() {
  const query = `CREATE TABLE IF NOT EXISTS coffee (
    id SERIAL,
    name VARCHAR(100),
    description TEXT,
    price NUMERIC,
    icon TEXT,
    category TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`;

  try {
    await db.query(query);
    console.log("Table created");
  } catch (error) {
    console.error("Failed to create table", error.error);
  }
}
initDB();
