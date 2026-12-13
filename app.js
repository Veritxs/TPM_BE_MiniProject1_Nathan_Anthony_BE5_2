import express from 'express';
import cors from 'cors';
import { appConfig } from './src/config/app.config.js';
import apiRoutes from './src/routes/index.js';
import { errorHandler, notFoundHandler } from './src/middlewares/errorHandler.js';

const app = express();

app.use(cors({ origin: appConfig.corsOrigin }));
app.use(express.json());
app.use(express.static('frontend'));

app.get('/api', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'KopiKu Weekly TCG Tournament Recap API is running.',
  });
});

app.use('/api', apiRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
