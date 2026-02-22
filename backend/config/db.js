const mongoose = require("mongoose");

function dbConfig() {
  mongoose
    .connect(process.env.DB_URL)
    .then(() => {
      console.log("Database connected successfully");
    })
    .catch((err) => {
      console.log(err);
    });
}

module.exports = dbConfig;
