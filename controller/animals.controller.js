const { readFile, writeFile } = require("../api/file-system");

const FILE = "animals.json";
exports.getAll = (req, res) => {
  const animals = readFile(FILE);
  res.status(200).json(animals);
};

exports.create = (req, res) => {
  const animals = readFile(FILE);

  const newAnimal = {
    id: Date.now(),
    ...req.body
  };

  animals.push(newAnimal);
  writeFile(FILE, animals);

  res.status(201).json(newAnimal);
};


exports.update = (req, res) => {
  const animals = readFile(FILE);
  const id = Number(req.params.id);

  const index = animals.findIndex(a => a.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Animal not found" });
  }

  animals[index] = { ...animals[index], ...req.body };
  writeFile(FILE, animals);

  res.json(animals[index]);
};


exports.remove = (req, res) => {
  const animals = readFile(FILE);
  const id = Number(req.params.id);

  const index = animals.findIndex(a => a.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Animal not found" });
  }

  const deletedAnimal = animals.splice(index, 1);
  writeFile(FILE, animals);

  res.json(deletedAnimal[0]);
};
