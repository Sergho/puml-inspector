export function formatOutput(serviceName: string, color: string, message: string): string {
  return `\x1b[${color}m[${serviceName}]\x1b[0m ${message}`;
}
