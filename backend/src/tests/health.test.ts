import express from 'express'
import request from 'supertest'

const app = express()

app.get('/health', (requisition, response) => {
    response.status(200).send('OK')
});

describe('Health Check', () => {
    it('should return 200 OK', async () => {
        const response = await request(app).get('/health');
        expect(response.status).toBe(200);
        expect(response.text).toBe('OK');
    });
});