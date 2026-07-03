const { addTask, completeTask, getTasks } = require('./tasks');
describe('Task logic', () => {
    test('adds a task', () => {
        const task = addTask('Buy milk');
        expect(task.title).toBe('Buy milk');
        expect(task.done).toBe(false);
    });
    test('rejects an empty title', () => {
        expect(() => addTask('')).toThrow('Title is required');
    });
    test('completes a task', () => {
        const task = addTask('Walk dog');
        const done = completeTask(task.id);
        expect(done.done).toBe(true);
    });
});
const request = require('supertest');
const app = require('./server');
describe('Task API', () => {
    test('GET /api/tasks returns a list', async () => {
        const res = await request(app).get('/api/tasks').expect(200);
        expect(Array.isArray(res.body)).toBe(true);
    });
    test('POST /api/tasks creates a task', async () => {
        const res = await request(app)
            .post('/api/tasks')
            .send({ title: 'Test task' })
            .expect(201);
        expect(res.body.title).toBe('Test task');
    });
    test('POST /api/tasks rejects empty title', async () => {
        await request(app)
            .post('/api/tasks')
            .send({ title: '' })
            .expect(400);
    });
});