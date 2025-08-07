import request from "supertest"
import app from "../index"
import fs from 'fs';
import path from 'path';

const dataPath = path.join(__dirname, '..', 'data', 'tasks.json');

beforeEach(() => {
    fs.writeFileSync(dataPath, '[]');
});

describe('PUT /api/tasks/:id', () => {
    it('deve atualizar uma tarefa existente', async () => {
        const createResponse = await request(app)
            .post('/api/tasks')
            .send({ title: 'Tarefa para atualizar' });

        const taskId = createResponse.body.id;

        const updateResponse = await request(app)
            .put(`/api/tasks/${taskId}`)
            .send({ title: 'Tarefa Atualizada', description: 'Descrição atualizada', completed: true });

        expect(updateResponse.status).toBe(200);
        expect(updateResponse.body).toHaveProperty('id', taskId);
        expect(updateResponse.body.title).toBe('Tarefa Atualizada');
        expect(updateResponse.body.description).toBe('Descrição atualizada');
        expect(updateResponse.body.completed).toBe(true);
    });

    it('deve retornar erro ao tentar atualizar uma tarefa inexistente', async () => {
        const response = await request(app)
            .put('/api/tasks/nonexistent-id')
            .send({ title: 'Tarefa Inexistente' });

        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('error', 'Task not found');
    });
})