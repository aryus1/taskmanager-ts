import express from 'express';
import taskRoutes from './routes/taskRoutes';

const app = express()
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (requisition, response) => {
    response.send('Backend is running!')
})

app.use('/api', taskRoutes)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})

export default app