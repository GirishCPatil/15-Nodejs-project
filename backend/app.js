const express = require('express');
const cors = require('cors');

const tableRoutes = require('./routes/tableRoutes');
const recordRoutes = require('./routes/recordRoutes');

const app = express();

app.use(cors({
  origin: '*',   // allow all origins (dev only)
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());

app.use('/tables', tableRoutes);
app.use('/records', recordRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(4000, () => {
  console.log('Server running on http://localhost:4000');
});
