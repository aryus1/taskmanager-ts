import request from "supertest"
import app from "../index"

describe('DELUETE /api/tasks/:id', () => {
    it('deve deletar uma tarefa existente', async () => {
        const response = await request(app)
        .post('/api/tasks')
        .send({ title: 'Tarefa para deletar' });

        const taskId = response.body.id;
        const deleteResponse = await request(app).delete(`/api/tasks/${taskId}`);

        expect(deleteResponse.status).toBe(204)
        expect(deleteResponse.body).toEqual({});
    })

    it('deve retornar erro ao tentar deletar uma tarefa inexistente', async () => {
        const response = await request(app).delete('/api/tasks/nonexistent-id');

        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('error', 'Task not found');
    })
})