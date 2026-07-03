require('dotenv').config();
const express = require('express');
const { addTask, completeTask, getTasks } = require('./task');
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
    res.send('Task API is running!');
});
app.get('/api/tasks', (req, res) => {
    res.json(getTasks());
});
app.post('/api/tasks', (req, res) => {
    try {
        const task = addTask(req.body.title);
        res.status(201).json(task);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', uptime: process.uptime() });
});
const PORT = process.env.PORT || 3000;
if (require.main === module) {
    app.listen(PORT, () => console.log(`Task API on port ${PORT}`));
}
module.exports = app;