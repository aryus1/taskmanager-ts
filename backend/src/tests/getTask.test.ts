import request from "supertest"
import app from "../index"

describe('GET /api/tasks', () => {
    it('deve retornar uma lista de tarefas (mesmo que vazia)', async () => {
        const response = await request(app).get('/api/tasks');

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it('deve retornar ao menos uma tarefa após criar uma', async () => {
        await request(app)
        .post('/api/tasks')
        .send({ title: 'Nova tarefa para teste' });

        const response = await request(app).get('/api/tasks');
        
        expect(response.body.length).toBeGreaterThan(0);
    })
})