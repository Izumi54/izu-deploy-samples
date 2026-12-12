const express = require("express");
const app = express();
const port = Number(process.env.PORT) || 3000;

app.get("/", (req, res) => {
  res.json({ name: "izu-sample-vuln", status: "ok" });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`izu-sample-vuln listening on ${port}`);
});
