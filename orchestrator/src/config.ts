import path from 'path';
import { ServiceConfig } from './types';

const baseDir = path.join(__dirname, '../..');

export const services: ServiceConfig[] = [
  {
    name: 'server:build',
    command: 'npm',
    args: ['run', 'build'],
    cwd: path.join(baseDir, 'server'),
    color: '92',
  },
  {
    name: 'client:build',
    command: 'npm',
    args: ['run', 'build'],
    cwd: path.join(baseDir, 'client'),
    color: '94',
  },
  {
    name: 'server',
    command: 'npm',
    args: ['run', 'start'],
    cwd: path.join(baseDir, 'server'),
    color: '32',
    needs: ['server:build'],
  },
  {
    name: 'client',
    command: 'npm',
    args: ['run', 'start'],
    cwd: path.join(baseDir, 'client'),
    color: '34',
    needs: ['client:build', 'server:build'],
  },
];
