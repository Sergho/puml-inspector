export function isRootComponent(componentName: string): boolean {
  return ['', '/', 'diagram'].includes(componentName);
}
