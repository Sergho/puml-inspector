import { ChildProcess } from 'child_process';

export interface ServiceConfig {
  name: string;
  command: string;
  args: string[];
  cwd: string;
  color: string;
  needs?: string[];
}

export interface ServiceProcess {
  name: string;
  process: ChildProcess;
}
