import request from 'supertest';
import app from '../index'

describe('POST /api/tasks', () => {
    it('deve criar uma nova tarefa com sucesso', async() => {
        const response = await request(app)
        .post('/api/tasks')
        .send({
            title: 'Nova Tarefa',
            description: 'Descrição da nova tarefa'
        });

        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('id');
        expect(response.body.title).toBe('Nova Tarefa');
        expect(response.body.completed).toBe(false);
    })

    it('deve retornar erro se o título estiver vazio', async() => {
        const response = await request(app)
        .post('/api/tasks')
        .send({title: '',});

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty('error', 'Title is required');
    })
})