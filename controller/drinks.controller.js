const { readFile, writeFile } = require("../api/file-system");
const FILE = "drinks.json";

exports.getAll = (req, res) => {
  res.json(readFile(FILE));
};

exports.create = (req, res) => {
  const data = readFile(FILE);
  const newItem = { id: Date.now(), ...req.body };
  data.push(newItem);
  writeFile(FILE, data);
  res.status(201).json(newItem);
};

exports.update = (req, res) => {
  const data = readFile(FILE);
  const id = Number(req.params.id);
  const index = data.findIndex(i => i.id === id);

  if (index === -1)
    return res.status(404).json({ message: "Not found" });

  data[index] = { ...data[index], ...req.body };
  writeFile(FILE, data);
  res.json(data[index]);
};

exports.remove = (req, res) => {
  const data = readFile(FILE);
  const id = Number(req.params.id);
  const index = data.findIndex(i => i.id === id);

  if (index === -1)
    return res.status(404).json({ message: "Not found" });

  const deleted = data.splice(index, 1);
  writeFile(FILE, data);
  res.json(deleted[0]);
};
