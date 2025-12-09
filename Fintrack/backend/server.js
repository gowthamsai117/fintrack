import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import {
  listTransactions,
  getTransaction,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary,
} from './crud.js';
import { validateTransaction } from './models.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: [
      'http://localhost:3000',
      'http://localhost:3001',
      /https:\/\/.*\.netlify\.app$/,
      /https:\/\/.*\.vercel\.app$/,
    ],
    credentials: true,
  })
);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// List all transactions
app.get('/api/transactions', async (req, res) => {
  try {
    const transactions = await listTransactions();
    res.json(transactions);
  } catch (error) {
    console.error('GET /api/transactions error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create transaction
app.post('/api/transactions', async (req, res) => {
  try {
    const { isValid, errors } = validateTransaction(req.body);

    if (!isValid) {
      return res.status(400).json({ errors });
    }

    const transaction = await createTransaction(req.body);
    res.status(201).json(transaction);
  } catch (error) {
    console.error('POST /api/transactions error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single transaction
app.get('/api/transactions/:id', async (req, res) => {
  try {
    const transaction = await getTransaction(req.params.id);

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json(transaction);
  } catch (error) {
    console.error('GET /api/transactions/:id error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update transaction
app.put('/api/transactions/:id', async (req, res) => {
  try {
    const { isValid, errors } = validateTransaction(req.body, true);

    if (!isValid) {
      return res.status(400).json({ errors });
    }

    const transaction = await updateTransaction(req.params.id, req.body);

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json(transaction);
  } catch (error) {
    console.error('PUT /api/transactions/:id error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete transaction
app.delete('/api/transactions/:id', async (req, res) => {
  try {
    const deleted = await deleteTransaction(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.status(204).send();
  } catch (error) {
    console.error('DELETE /api/transactions/:id error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get summary
app.get('/api/reports/summary', async (req, res) => {
  try {
    const summary = await getSummary();
    res.json(summary);
  } catch (error) {
    console.error('GET /api/reports/summary error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
  console.log(`✓ CORS enabled for localhost:3000 and Netlify domains`);
});
