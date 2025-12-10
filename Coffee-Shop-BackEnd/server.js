const express = require("express");
const coffeeRouter = require("./src/routes/coffee_router");
const cors = require("cors");
const app = express();
const PORT = 4000;
app.use(express.json());
app.use(cors());
app.use("/coffee", coffeeRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
