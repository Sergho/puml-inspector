import { spawn } from 'child_process';
import { ServiceConfig, ServiceProcess } from '../types';
import { formatOutput } from './formatOutput';
import { formatError } from './formatError';

export function startService(config: ServiceConfig, onFinish: (process: ServiceProcess) => void): ServiceProcess {
  const { command, args, cwd, name, color } = config;

  const proc = spawn(command, args, {
    cwd,
    stdio: 'pipe',
    shell: true,
    env: { ...process.env, FORCE_COLOR: '0' },
  });

  const serviceProcess: ServiceProcess = {
    name,
    process: proc,
  };

  proc.stdout?.on('data', (data: Buffer) => {
    const lines = data
      .toString()
      .split('\n')
      .filter(line => line.trim());
    lines.forEach(line => {
      console.log(formatOutput(name, color, line));
    });
  });

  proc.stderr?.on('data', (data: Buffer) => {
    const lines = data
      .toString()
      .split('\n')
      .filter(line => line.trim());
    lines.forEach(line => {
      console.log(formatError(name, color, line));
    });
  });

  proc.on('close', (code: number | null, signal: string | null) => {
    if (code || signal) return;

    onFinish(serviceProcess);
  });

  return serviceProcess;
}
