const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3003;

app.get('/', async (req, res) => {
  try {
    const userRes = await axios.get('http://user-service:3000/api/users');
    const productRes = await axios.get('http://product-service:3001/product');
    
    const users = userRes.data;
    const project = productRes.data;

    const html = `
    <html>
      <head>
        <style>
          body { font-family: 'Segoe UI', sans-serif; background: #eceff1; padding: 40px; }
          .container { max-width: 800px; margin: auto; }
          .header { background: #263238; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
          .card { background: white; padding: 20px; border-radius: 0 0 8px 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-bottom: 20px; }
          .team-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 20px; }
          .user-card { border: 1px solid #ddd; padding: 10px; border-radius: 5px; background: #fafafa; }
          .role { font-size: 0.85em; color: #546e7a; font-weight: bold; }
          .skills { font-size: 0.8em; color: #1e88e5; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>${project.name}</h1>
            <p>Status: ${project.status} | Version: ${project.version}</p>
          </div>
          <div class="card">
            <h2>Assigned Resource Team</h2>
            <div class="team-grid">
              ${users.map(u => `
                <div class="user-card">
                  <strong>${u.name}</strong><br>
                  <span class="role">${u.role}</span><br>
                  <span class="skills">${u.skills.join(' • ')}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </body>
    </html>`;

    res.send(html);
  } catch (error) {
    res.status(500).send("Communication Error: Check if all containers are running.");
  }
});

app.listen(PORT, () => console.log(`Gateway UI listening on ${PORT}`));