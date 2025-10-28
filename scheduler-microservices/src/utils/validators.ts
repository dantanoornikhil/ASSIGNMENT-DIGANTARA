export function validateJobInput(input: any): string | null {
  if (typeof input.name !== 'string' || !input.name) return 'Job name is required.';
  if (typeof input.interval !== 'string' || !input.interval) return 'Interval is required.';
  if (!input.nextRun || isNaN(Date.parse(input.nextRun))) return 'A valid nextRun timestamp is required.';
  // details can be any JSON object
  return null;
}
