import prisma from '../database/index';
import { Job } from '../models/job';

export class JobService {
  async listJobs(): Promise<Job[]> {
    return prisma.job.findMany();
  }

  async getJobById(id: string): Promise<Job | null> {
    return prisma.job.findUnique({ where: { id } });
  }

  async createJob(input: Partial<Job>): Promise<Job> {
    const job = await prisma.job.create({
      data: {
        name: input.name!,
        interval: input.interval!,
        lastRun: input.lastRun || null,
        nextRun: new Date(input.nextRun!),
        details: input.details || {},
      },
    });
    return job;
  }
}
