let tasks = [];
let nextId = 1;
function addTask(title) {
    if (!title || title.trim() === '') {
        throw new Error('Title is required');
    }
    const task = { id: nextId++, title: title.trim(), done: false };
    tasks.push(task);
    return task;
}
function completeTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) throw new Error('Task not found');
    task.done = true;
    return task;
}
function getTasks() {
    return tasks;
}
module.exports = { addTask, completeTask, getTasks };