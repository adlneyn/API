const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const dataPath = path.join(__dirname, "../data/items.json");

// helper baca data
const readData = () => {
  const data = fs.readFileSync(dataPath);
  return JSON.parse(data);
};

// helper tulis data
const writeData = (data) => {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

// CREATE
router.post("/", (req, res) => {
  const items = readData();
  const newItem = {
    id: Date.now(),
    name: req.body.name
  };
  items.push(newItem);
  writeData(items);
  res.status(201).json(newItem);
});

// READ ALL
router.get("/", (req, res) => {
  res.json(readData());
});

// READ BY ID
router.get("/:id", (req, res) => {
  const items = readData();
  const item = items.find(i => i.id == req.params.id);
  if (!item) return res.status(404).json({ message: "Data tidak ditemukan" });
  res.json(item);
});

// UPDATE
router.put("/:id", (req, res) => {
  const items = readData();
  const index = items.findIndex(i => i.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Data tidak ditemukan" });

  items[index].name = req.body.name;
  writeData(items);
  res.json(items[index]);
});

// DELETE
router.delete("/:id", (req, res) => {
  let items = readData();
  items = items.filter(i => i.id != req.params.id);
  writeData(items);
  res.json({ message: "Data berhasil dihapus" });
});

module.exports = router;
