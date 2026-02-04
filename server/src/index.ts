import 'dotenv/config';
import express, { Express } from 'express';
import cors from 'cors';
import { initializeExercises } from './exercises/index.js';
import exerciseRoutes from './routes/exercises.js';

const app: Express = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize exercises
initializeExercises();

// Routes
app.use('/api/exercises', exerciseRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK', message: 'Polish Exercises API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
