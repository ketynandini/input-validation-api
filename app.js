const express = require("express");
const app = express();
const authRoutes = require("./routes/authRoutes");

// middleware untuk parsing JSON
app.use(express.json());

// routes
app.use("/api", authRoutes);

// server jalan
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
