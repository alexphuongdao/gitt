import express, { Express } from 'express';
import cors from 'cors';

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date() });
});

// API routes
app.get('/api/users', (req, res) => {
  res.json([
    { id: 1, name: 'Alice', role: 'admin' },
    { id: 2, name: 'Bob', role: 'user' }
  ]);
});

app.post('/api/users', (req, res) => {
  // Validate request body
  if (!req.body.name || req.body.name.trim() === '') {
    return res.status(400).json({ error: 'Name is required' });
  }

  const newUser = {
    id: 3,
    name: req.body.name,
    role: req.body.role || 'user',
    createdAt: new Date()
  };
  res.status(201).json(newUser);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
