const express = require("express");
const app = express();
const port = Number(process.env.PORT) || 3000;

app.get("/", (req, res) => {
  res.json({ name: "izu-sample-slow-health", status: "ok" });
});

app.get("/health", (req, res) => {
  setTimeout(() => {
    res.status(200).json({ status: "ok", note: "slow but healthy" });
  }, 5000);
});

app.listen(port, "0.0.0.0", () => {
  console.log(`izu-sample-slow-health listening on ${port}`);
});
