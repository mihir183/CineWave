const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const db = require("./config/db");
db();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/movies", require("./routers/movie.route"));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
