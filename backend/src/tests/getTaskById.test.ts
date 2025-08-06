import request from 'supertest';
import app from '../index'

describe('GET /api/tasks/:id', () => {
    it('deve retornar uma tarefa existente pelo ID', async () => {
        const createResponse = await request(app)
            .post('/api/tasks')
            .send({ title: 'Tarefa para buscar' });

        const taskId = createResponse.body.id;

        const response = await request(app)
            .get(`/api/tasks/${taskId}`);

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('id', taskId);
        expect(response.body.title).toBe('Tarefa para buscar');
    });

    it('deve retornar erro ao tentar buscar uma tarefa inexistente', async () => {
        const response = await request(app)
            .get('/api/tasks/nonexistent-id');

        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('error', 'Task not found');
    });
})