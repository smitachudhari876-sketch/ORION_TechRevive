require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { GoogleGenerativeAI } = require('@google/generative-ai');


const app = express();
const PORT = 5000;
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);


// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-Memory Data Store
let leaves = [];
let orders = [];

// Helper to generate ID
const generateId = () => Math.random().toString(36).substr(2, 9);

// --- Routes ---

app.get('/', (req, res) => {
    res.send('E-SIGN+ Backend is Running');
});

// 1. LEAVES API

// GET all leaves
app.get('/api/leaves', (req, res) => {
    res.json(leaves);
});

// POST create leave
app.post('/api/leaves', (req, res) => {
    const { studentName, leaveType, dates, reason, attendance } = req.body;
    
    if (!studentName || !leaveType || !dates) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const newLeave = {
        id: generateId(),
        studentName,
        leaveType,
        dates,
        reason,
        attendance: attendance || '75%', // Default mock value if not provided
        status: 'Pending',
        createdAt: new Date()
    };

    leaves.push(newLeave);
    console.log('New Leave Request:', newLeave);
    res.status(201).json(newLeave);
});

// PUT update leave status
app.put('/api/leaves/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const leaveIndex = leaves.findIndex(l => l.id === id);
    if (leaveIndex === -1) {
        return res.status(404).json({ error: 'Leave request not found' });
    }

    leaves[leaveIndex].status = status;
    console.log(`Leave ${id} updated to ${status}`);
    res.json(leaves[leaveIndex]);
});

// 2. ORDERS API

// GET all orders
app.get('/api/orders', (req, res) => {
    res.json(orders);
});

// POST create order
app.post('/api/orders', (req, res) => {
    const { items, pickupTime, totalTime } = req.body;

    if (!items || items.length === 0 || !pickupTime) {
        return res.status(400).json({ error: 'Missing items or pickup time' });
    }

    const newOrder = {
        id: generateId(),
        items, // Array of item names/objects
        pickupTime,
        totalTime,
        status: 'Preparing',
        createdAt: new Date()
    };

    orders.push(newOrder);
    console.log('New Order:', newOrder);
    res.status(201).json(newOrder);
});

// PUT update order status
app.put('/api/orders/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const orderIndex = orders.findIndex(o => o.id === id);
    if (orderIndex === -1) {
        return res.status(404).json({ error: 'Order not found' });
    }

    orders[orderIndex].status = status;
    console.log(`Order ${id} updated to ${status}`);
    res.json(orders[orderIndex]);
});
// 3. GEN AI API - Generate Formal Leave Text
app.post('/api/generate-leave-text', async (req, res) => {
  try {
    const { reason } = req.body;

    if (!reason) {
      return res.status(400).json({ error: 'Reason is required' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `Convert the following informal leave reason into a formal college leave application:\n"${reason}"`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    res.json({ formalText: text });
  } catch (error) {
    console.error('GenAI Error:', error);
    res.status(500).json({ error: 'GenAI API failed' });
  }
});


// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
