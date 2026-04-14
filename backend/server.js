const app = require('./src/app');
const db = require('./src/models');

const PORT = process.env.PORT || 5000;

// Sync database
db.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});