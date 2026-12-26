import express from 'express';
import cors from 'cors';
import v1Routes from './routes/v1/index.js';
import errorHandler from './middlewares/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res)=> {
    res.status(200).json({success: true, status: 'ok'});
});

app.use('/api/v1', v1Routes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.originalUrl} not found`
    });
});

app.use(errorHandler);

export default app;