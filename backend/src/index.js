require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/database');
const userRoutes = require('./routes/users');
const weatherRoutes = require('./routes/weather');

const app = express();
app.use(cors());
app.use(express.json());

db.authenticate()
  .then(() => console.log('✅ MySQL OK'))
  .catch(err => console.error('❌ MySQL ERROR:', err));
db.sync();

app.use('/users', userRoutes);
app.use('/weather', weatherRoutes);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Backend rodando em http://localhost:${PORT}`);
});
