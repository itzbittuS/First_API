require('dotenv').config();
const express = require('express');
const router = require('./routes/router');

const app = express();
const port = process.env.PORT || 3000;

app.use('/api', router);

app.listen(port, () => {
  console.log(` Server running at http://localhost:${port}`);
});
