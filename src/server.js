const app = require('./app');

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`SlayFirst API is running on http://localhost:${PORT}`);
});