import { Request, Response } from 'express';
import { JobService } from '../services/jobServices';
import { validateJobInput } from '../utils/validators';

const jobService = new JobService();

export class JobController {
  async listJobs(req: Request, res: Response) {
    const jobs = await jobService.listJobs();
    res.json(jobs);
  }

  async getJobById(req: Request, res: Response) {
    const job = await jobService.getJobById(req.params.id);
    if (!job) {
      return res.status(404).json({ error: 'Job not found.' });
    }
    res.json(job);
  }

  async createJob(req: Request, res: Response) {
    const validationError = validateJobInput(req.body);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }
    try {
      const job = await jobService.createJob(req.body);
      res.status(201).json(job);
    } catch (e) {
      res.status(500).json({ error: 'Failed to create job.' });
    }
  }
}
