const express = require("express");
const cors = require("cors");
require("dotenv").config();

const travelRoutes = require("./routes/travel");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/travel", travelRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "AI Travel Agent API is running 🚀",
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});