import { Router } from 'express';
import { JobController } from '../controllers/jobController';

const router = Router();
const controller = new JobController();

router.get('/jobs', controller.listJobs.bind(controller));
router.get('/jobs/:id', controller.getJobById.bind(controller));
router.post('/jobs', controller.createJob.bind(controller));

export default router;
