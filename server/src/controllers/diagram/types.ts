export interface RenderDiagramParams {
  diagramName: string;
}

export interface RenderDiagramResponse {
  svg: string;
}

export interface ParentDiagramParams {
  diagramName: string;
}

export interface ParentDiagramResponse {
  parent: string | null;
}

export interface PumlSourceParams {
  diagramName: string;
}

export interface PumlSourceResponse {
  source: string;
}

export interface RenderPumlBody {
  source: string;
  diagramName: string;
}

export interface RenderPumlResponse {
  svg: string;
}

export interface SavePumlSourceParams {
  diagramName: string;
}

export interface SavePumlSourceBody {
  source: string;
}

export interface SavePumlSourceResponse {
  success: boolean;
}
