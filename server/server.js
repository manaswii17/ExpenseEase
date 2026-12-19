console.log('UPDATED SERVER FILE IS RUNNING');
const express = require('express');
const cors = require('cors');
require('dotenv').config();



const app = express();
const connectDB = require('./config/db');
const expenseRoutes = require('./routes/expenseRoutes');
console.log(
  'REGISTERED ROUTES:',
  expenseRoutes.stack.map(layer => layer.route?.path)
);

// Middleware
app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working!' });
});
app.use(cors());
app.use(express.json());
app.use('/api/expenses', (req, res, next) => {
  console.log('EXPENSE API REQUEST:', req.method, req.originalUrl);
  next();
});

app.use('/api/expenses', expenseRoutes);
console.log('EXPENSE ROUTES REGISTERED');
app.get('/api/test', (req, res) => {
  res.send('Expense routes are connected!');
});

// Test API
app.get('/', (req, res) => {
  res.send('ExpenseEase API is running!');
});

// Server port
const PORT = process.env.PORT || 5000;

// Connect database and start server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
