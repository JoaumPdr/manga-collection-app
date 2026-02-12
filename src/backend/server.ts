import express from 'express';
import cors from 'cors';
import { prisma } from './prisma';
import { importWork } from '../../execution/import_work';

const app = express();
const PORT = process.env.API_PORT || 3000;

app.use(cors());
app.use(express.json());

// Content Routes
app.get('/api/works', async (req, res) => {
    try {
        const works = await prisma.work.findMany({
            include: { versions: { include: { volumes: true } } }
        });
        res.json(works);
    } catch (e) {
        res.status(500).json({ error: String(e) });
    }
});

app.get('/api/works/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const work = await prisma.work.findUnique({
            where: { id },
            include: { versions: { include: { volumes: { include: { collectionItem: true } } } } }
        });
        if (!work) return res.status(404).json({ error: 'Work not found' });
        res.json(work);
    } catch (e) {
        res.status(500).json({ error: String(e) });
    }
});

app.post('/api/works', async (req, res) => {
    const { title, author, genre } = req.body;
    try {
        const work = await prisma.work.create({
            data: { title, author, genre }
        });
        res.json(work);
    } catch (e) {
        res.status(500).json({ error: String(e) });
    }
});

// Orchestrator / Automation Routes
app.post('/api/import', async (req, res) => {
    const { title } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });

    try {
        const result = await importWork({ title });
        if (!result) return res.status(404).json({ error: 'Work not found in external sources' });
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Import failed' });
    }
});

// Start server
const server = app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});

export default server;
