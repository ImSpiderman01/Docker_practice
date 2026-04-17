const express = require('express');
const app = express();
const PORT = 3001;

const project = {
  name: "Cloud & Containers Skill Test Prep",
  version: "2.0.0",
  deadline: "Tomorrow",
  status: "In Progress (Practice Round 1)"
};

app.get('/product', (req, res) => {
  res.json(project);
});

app.listen(PORT, () => console.log(`Product Service active on ${PORT}`));