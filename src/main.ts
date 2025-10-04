import express from 'express';
import { createUserRoutes } from './infra/routes/userRoutes';

const app = express();

app.use(express.json());

app.use('/api/v1/users', createUserRoutes());

app.get('/', (_, res) => {
    res.json({ message: "Hello World" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});