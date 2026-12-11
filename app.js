const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello! Testing Docker Image with Trivy.');
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});
