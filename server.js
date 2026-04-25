
const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

const DATA_FILE = "data.json";

// endpoint ESP32 kirim data
app.post("/api/data", (req, res) => {
    const data = req.body;

    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

    console.log("Data masuk:", data);
    res.json({ status: "ok" });
});

// endpoint ambil data ke dashboard
app.get("/api/data", (req, res) => {
    if (!fs.existsSync(DATA_FILE)) {
        return res.json({ gas: 0 });
    }

    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    res.json(data);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server jalan di port", PORT));
