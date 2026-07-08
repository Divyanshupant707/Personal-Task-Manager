const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const os = require('os');

// Point the fileStore at a temporary, throwaway data file BEFORE requiring
// the app, so tests never touch the real data/tasks.json.
const tempFile = path.join(os.tmpdir(), `tasks-test-${Date.now()}.json`);
fs.writeFileSync(tempFile, '[]');
process.env.TASKS_FILE = tempFile;

const createApp = require('../app');

let server;
let baseUrl;

test.before(() => {
  const app = createApp();
  server = app.listen(0);
  const { port } = server.address();
  baseUrl = `http://localhost:${port}`;
});

test.after(() => {
  server.close();
  fs.unlinkSync(tempFile);
});

test('POST /api/tasks creates a task, GET /api/tasks returns it', async () => {
  const createRes = await fetch(`${baseUrl}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Write tests', description: 'For the API' }),
  });

  assert.strictEqual(createRes.status, 201);
  const created = await createRes.json();
  assert.strictEqual(created.title, 'Write tests');
  assert.strictEqual(created.completed, false);
  assert.ok(created.id);

  const listRes = await fetch(`${baseUrl}/api/tasks`);
  assert.strictEqual(listRes.status, 200);
  const tasks = await listRes.json();
  assert.strictEqual(tasks.length, 1);
  assert.strictEqual(tasks[0].title, 'Write tests');
});

test('POST /api/tasks without a title returns 400', async () => {
  const res = await fetch(`${baseUrl}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ description: 'Missing title' }),
  });

  assert.strictEqual(res.status, 400);
  const body = await res.json();
  assert.match(body.error, /title/i);
});

test('PATCH /api/tasks/:id/toggle flips completed status', async () => {
  const createRes = await fetch(`${baseUrl}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Toggle me' }),
  });
  const created = await createRes.json();

  const toggleRes = await fetch(`${baseUrl}/api/tasks/${created.id}/toggle`, {
    method: 'PATCH',
  });
  assert.strictEqual(toggleRes.status, 200);
  const toggled = await toggleRes.json();
  assert.strictEqual(toggled.completed, true);
});

test('DELETE /api/tasks/:id removes the task', async () => {
  const createRes = await fetch(`${baseUrl}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Delete me' }),
  });
  const created = await createRes.json();

  const deleteRes = await fetch(`${baseUrl}/api/tasks/${created.id}`, {
    method: 'DELETE',
  });
  assert.strictEqual(deleteRes.status, 200);

  const getRes = await fetch(`${baseUrl}/api/tasks/${created.id}/toggle`, {
    method: 'PATCH',
  });
  assert.strictEqual(getRes.status, 404);
});
