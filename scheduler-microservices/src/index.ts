import express from 'express';
import jobRoutes from './routes/jobRoutes';

const app = express();
app.use(express.json());

app.use('/api', jobRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Scheduler microservice listening on port ${port}`);
});

export default app;
