import { ServiceConfig } from '../types';

export function validateConfig(services: ServiceConfig[]): void {
  const serviceNames = new Set(services.map(s => s.name));

  for (const service of services) {
    if (!service.needs) continue;

    for (const dependency of service.needs) {
      if (!serviceNames.has(dependency)) {
        throw new Error(`Dependency "${dependency}" of "${service.name}" doesn't exists`);
      }
    }
  }
}
