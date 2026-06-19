import express from 'express';
import errorMiddleware from './middlewares/error.middleware.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'sportnest server',
    });
});

app.use(errorMiddleware);

export default app;
