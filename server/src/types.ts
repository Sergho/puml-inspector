export interface DiagramResponse {
  path: string;
}

export interface ErrorResponse {
  error: string;
}

export interface ServerConfig {
  port: number;
  renderDir: string;
  diagramDir: string;
}
