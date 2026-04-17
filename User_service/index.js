const express = require('express');
const app = express();
const PORT = 3000;

const users = [
  { id: 1, name: "Jay", role: "Scrum Master", skills: ["Agile", "Docker"] },
  { id: 2, name: "Sandeep", role: "Product Owner", skills: ["Backlog Grooming", "Strategy"] },
  { id: 3, name: "Sarah", role: "DevOps Engineer", skills: ["AWS", "CI/CD"] },
  { id: 4, name: "Arjun", role: "Full Stack Developer", skills: ["Node.js", "Python"] },
  { id: 5, name: "Priya", role: "QA Automation", skills: ["Selenium", "Cypress"] },
  { id: 6, name: "Rahul", role: "SRE Engineer", skills: ["Kubernetes", "Monitoring"] }
];

app.get('/api/users', (req, res) => {
  res.json(users);
});

app.listen(PORT, () => console.log(`User Service active on ${PORT}`));