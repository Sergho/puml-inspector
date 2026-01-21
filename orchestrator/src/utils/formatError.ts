export function formatError(serviceName: string, color: string, message: string): string {
  return `\x1b[${color}m[${serviceName}]\x1b[0m \x1b[31m${message}\x1b[0m`;
}
