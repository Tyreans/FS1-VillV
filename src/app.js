import express from 'express';
import negociosRoutes from './routes/negocios.routes.js';
import {logger} from './middleware/logger.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(express.json());
app.use(logger);

app.get('/api/health', (_req, res) =>{
    res.json({ok: true, servicio: 'direcorio-laguna'});
});

app.get('/api/error-demo', (req, res, next) => {
    const err = new Error('Falla controlada de demostración');
    err.status = 500;
    next(err);
});

app.use('/api/negocios', negociosRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;