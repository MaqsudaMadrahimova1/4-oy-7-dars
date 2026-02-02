const { readFile, writeFile } = require("../api/file-system");

const FILE = "fruits.json";

exports.getAll = (req, res) => {
  const fruits = readFile(FILE);
  res.status(200).json(fruits);
};


exports.create = (req, res) => {
  const fruits = readFile(FILE);

  const newFruits = {
    id: Date.now(),
    ...req.body
  };

  fruits.push(newFruits);
  writeFile(FILE, fruits);

  res.status(201).json(newFruits);
};


exports.update = (req, res) => {
  const fruits = readFile(FILE);
  const id = Number(req.params.id);

  const index = fruits.findIndex(a => a.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Fruits not found" });
  }

  fruits[index] = { ...fruits[index], ...req.body };
  writeFile(FILE, fruits);

  res.json(fruits[index]);
};


exports.remove = (req, res) => {
  const fruits = readFile(FILE);
  const id = Number(req.params.id);

  const index = fruits.findIndex(a => a.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Fruits not found" });
  }

  const deletedFruits = fruits.splice(index, 1);
  writeFile(FILE, fruits);

  res.json(deletedFruits[0]);
};
