import { ServiceConfig, ServiceProcess } from './types';
import { services } from './config';
import { validateConfig } from './utils/validateConfig';
import { startService } from './utils/startService';
import { stopAllServices } from './utils/stopAllServices';

const waiting = new Map<ServiceConfig, Set<string>>();
const running = new Set<ServiceProcess>();

function startTask(config: ServiceConfig) {
  const process = startService(config, process => {
    running.delete(process);

    waiting.forEach((needs, service) => {
      needs.delete(config.name);

      if (needs.size === 0) {
        waiting.delete(service);
        startTask(service);
      }
    });
  });
  running.add(process);
}

function main(): void {
  console.log('Orchestrator Started!');

  validateConfig(services);

  for (const service of services) {
    if (!service.needs || !service.needs.length) {
      startTask(service);
    } else {
      waiting.set(service, new Set(service.needs));
    }
  }

  process.on('SIGINT', () => stopAllServices(running));
  process.on('SIGTERM', () => stopAllServices(running));
}

main();
