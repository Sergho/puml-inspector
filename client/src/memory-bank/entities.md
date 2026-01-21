# Entities Layer

## Overview

Entities represent business domain objects with their logic, API interactions, and state management. They are independent and can be used across different features.

## Structure

Each entity follows this structure:

```
entities/
  entity-name/
    api/          # API interactions
    model/        # Types and interfaces
    lib/          # Hooks and utilities
    ui/           # UI components
    config/       # Configuration constants
    index.ts      # Public API
```

## Available Entities

### 1. entities/diagram

**Purpose**: Manage diagram data fetching and real-time updates

**API** (`api/`):

- `diagramApi.ts` - HTTP requests for diagram data
  - `fetchDiagramPath(diagramName)` - Get SVG path for diagram
  - `fetchDiagramSvg(diagramName)` - Fetch full SVG content
- `diagramSocket.ts` - WebSocket connection management
  - `connect()` - Establish Socket.IO connection
  - `disconnect()` - Close connection
  - `subscribeToDiagram(name, callback)` - Subscribe to diagram updates
- `types.ts` - API response types
  - `DiagramResponse` - { path: string }

**Config** (`config/`):

- `constants.ts`
  - `API_URL` - Backend API endpoint
  - `SOCKET_URL` - WebSocket server endpoint

**Public API**:

```typescript
import {
  fetchDiagramPath,
  fetchDiagramSvg,
  diagramSocket,
  DiagramResponse,
  API_URL,
  SOCKET_URL,
} from '@entities/diagram';
```

**Usage Example**:

```typescript
// Fetch diagram
const svgContent = await fetchDiagramSvg('MyDiagram');

// Subscribe to updates
const unsubscribe = diagramSocket.subscribeToDiagram('MyDiagram', () => {
  console.log('Diagram updated!');
});
```

---

### 2. entities/svg

**Purpose**: SVG viewing, interaction (zoom, pan, drag), and navigation

**UI** (`ui/`):

- `SvgViewer/` - Main SVG display component
  - Props: `{ svgContent: string, className?: string }`
  - Features: zoom, pan, drag, click navigation

**Lib** (`lib/`):

- `hooks/useSvgTransform.ts` - Zoom and pan transformation
  - Returns: `{ transform, setTransform, lastTransformRef }`
  - Handles: wheel zoom, centering on load
- `hooks/useDragAndDrop.ts` - Drag interaction
  - Returns: `{ isDragging, hasDraggedRef, handleMouseDown, handleMouseMove, handleMouseUp }`
  - Supports: mouse and touch events
- `utils/svgNavigation.ts` - Find clickable elements
  - `findComponentName(element)` - Extract diagram name from SVG element

**Model** (`model/`):

- `types.ts`
  - `Transform` - { x: number, y: number, scale: number }
  - `Point` - { x: number, y: number }

**Config** (`config/`):

- `constants.ts`
  - `ZOOM_SENSITIVITY` - 0.001
  - `MIN_SCALE` - 0.1
  - `MAX_SCALE` - 10
  - `DRAG_THRESHOLD` - 5 pixels

**Public API**:

```typescript
import {
  SvgViewer,
  SvgViewerProps,
  useSvgTransform,
  useDragAndDrop,
  findComponentName,
  Transform,
  Point,
  ZOOM_SENSITIVITY,
  MIN_SCALE,
  MAX_SCALE,
  DRAG_THRESHOLD,
} from '@entities/svg';
```

**Usage Example**:

```typescript
// Use SvgViewer component
<SvgViewer svgContent={svg} className="my-viewer" />

// Or build custom viewer
const { transform, setTransform, lastTransformRef } = useSvgTransform(
  containerRef,
  svgContainerRef,
  svgContent
);

const { isDragging, handleMouseDown, handleMouseMove, handleMouseUp } = useDragAndDrop(
  setTransform,
  lastTransformRef
);
```

---

### 3. entities/navigation

**Purpose**: Navigation UI components

**UI** (`ui/`):

- `BackButton/` - Back navigation button
  - Props: `{ onClick: () => void, className?: string }`
  - Styled with CSS module

**Public API**:

```typescript
import { BackButton } from '@entities/navigation';
```

**Usage Example**:

```typescript
<BackButton onClick={() => navigate(-1)} />
```

---

## Design Principles

### 1. Independence

Each entity is self-contained and doesn't depend on other entities or higher layers.

### 2. Business Logic

Entities contain domain-specific logic, not generic utilities (those go in shared).

### 3. Reusability

Entities can be used by multiple features without modification.

### 4. Public API

All exports go through `index.ts` - internal structure is hidden.

### 5. Type Safety

Full TypeScript coverage with explicit types exported.

## Adding New Entity

1. Create directory: `entities/new-entity/`
2. Add subdirectories as needed: `api/`, `model/`, `lib/`, `ui/`, `config/`
3. Implement functionality
4. Create `index.ts` with public exports
5. Document in this file
6. Use via `@entities/new-entity` alias

## Migration Notes

Previously, business logic was scattered across:

- `src/hooks/` - Now in `entities/svg/lib/hooks/`
- `src/utils/` - Now in `entities/svg/lib/utils/`
- `src/config/` - Now in `entities/*/config/`
- `shared/api/` - Now in `entities/diagram/api/`

This migration improves:

- **Cohesion**: Related code is together
- **Discoverability**: Clear entity boundaries
- **Reusability**: Entities are self-contained
- **Maintainability**: Changes are localized
