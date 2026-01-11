const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { db } = require('./firebaseAdmin');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes logic using Firestore

app.get('/', (req, res) => {
    res.send('E-SIGN+ Backend is Running with Firebase Service');
});

// --- LEAVES API ---

// GET all leaves (Filtered)
app.get('/api/leaves', async (req, res) => {
    try {
        const { studentId, status } = req.query;
        let query = db.collection('leaves');

        if (studentId) {
            query = query.where('studentId', '==', studentId);
        }
        if (status) {
            query = query.where('status', '==', status);
        }

        // Order by date desc
        query = query.orderBy('createdAt', 'desc');

        const snapshot = await query.get();
        const leaves = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(leaves);
    } catch (error) {
        console.error("Error fetching leaves:", error);
        res.status(500).json({ error: error.message });
    }
});

// POST create leave
app.post('/api/leaves', async (req, res) => {
    try {
        const { studentId, studentName, reason, date, returnTime } = req.body;

        if (!studentId || !date) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const newLeave = {
            studentId,
            studentName,
            reason,
            date,
            returnTime,
            status: 'Pending',
            createdAt: new Date().toISOString()
        };

        const docRef = await db.collection('leaves').add(newLeave);
        res.status(201).json({ id: docRef.id, ...newLeave });
    } catch (error) {
        console.error("Error creating leave:", error);
        res.status(500).json({ error: error.message });
    }
});

// PUT update leave status
app.put('/api/leaves/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        await db.collection('leaves').doc(id).update({
            status,
            actionAt: new Date().toISOString()
        });

        res.json({ id, status, message: 'Updated successfully' });
    } catch (error) {
        console.error("Error updating leave:", error);
        res.status(500).json({ error: error.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
