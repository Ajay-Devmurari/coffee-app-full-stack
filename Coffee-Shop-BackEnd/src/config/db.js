const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  user: "coffee",
  password: "coffee",
  database: "coffee_db",
  port: 5454,
});

pool
  .connect()
  .then(() => {
    console.log(`Connected ${pool.options.port}`);
  })
  .catch((error) => {
    console.error(`Failed to Connect `, error);
  });

module.exports = pool;
