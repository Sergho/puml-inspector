import { ServiceProcess } from '../types';

let isStopping = false;

export function stopAllServices(running: Set<ServiceProcess>): void {
  if (isStopping) return;
  isStopping = true;

  console.log('\nStopping all services...');

  for (const service of running) {
    console.log(`Stopping "${service.name}"...`);
    service.process.kill('SIGTERM');
  }
}
