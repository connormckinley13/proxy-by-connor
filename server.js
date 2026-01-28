import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// serve the website
app.use(express.static(path.join(__dirname, "public")));

app.get("/search", async (req, res) => {
  const q = req.query.q;
  if (!q) return res.status(400).json({ error: "Missing query" });

  const url =
    "https://en.wikipedia.org/w/api.php?" +
    new URLSearchParams({
      action: "query",
      list: "search",
      srsearch: q,
      format: "json",
      origin: "*"
    });

  const response = await fetch(url);
  const data = await response.json();
  res.json(data.query.search);
});

app.listen(3000, () => {
  console.log("Website running at http://localhost:3000");
});
