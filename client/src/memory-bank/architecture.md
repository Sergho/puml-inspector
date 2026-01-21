# Client Architecture

## Overview

Client application follows Feature-Sliced Design (FSD) architecture with clear separation of concerns.

## FSD Structure

### Layers (from bottom to top)

1. **shared** - Reusable UI components, utilities (no business logic)
2. **entities** - Business entities with their logic, API, models
3. **features** - User features and interactions
4. **widgets** - Composite components combining features
5. **pages** - Route-level components
6. **app** - Application initialization and global providers

## Entities

### entities/diagram

Business logic for diagram operations:

- **api/diagramApi.ts** - Fetch diagram path and SVG content
- **api/diagramSocket.ts** - WebSocket connection for real-time updates
- **api/types.ts** - API response types
- **config/constants.ts** - API_URL, SOCKET_URL
- **index.ts** - Public API exports

### entities/svg

SVG viewing and interaction logic:

- **ui/SvgViewer/** - Main SVG viewer component
- **lib/hooks/useSvgTransform.ts** - Zoom and pan transformation
- **lib/hooks/useDragAndDrop.ts** - Drag and drop interaction
- **lib/utils/svgNavigation.ts** - Navigate to diagram elements
- **model/types.ts** - Transform, Point types
- **config/constants.ts** - ZOOM_SENSITIVITY, MIN_SCALE, MAX_SCALE, DRAG_THRESHOLD
- **index.ts** - Public API exports

### entities/navigation

Navigation components:

- **ui/BackButton/** - Back navigation button
- **index.ts** - Public API exports

## Features

### features/diagram-renderer

Diagram loading and rendering:

- **ui/DiagramRenderer/** - Component that loads and displays diagrams
- **hooks/useDiagramRenderer.ts** - Hook with Socket.IO subscription for auto-reload
- **index.ts** - Public API exports

## Widgets

### widgets/diagram-viewer

Complete diagram viewing experience:

- **components/DiagramViewer/** - Composition of BackButton + DiagramRenderer
- **index.ts** - Public API exports

## Pages

### pages/DiagramPage

Route-level page component:

- Extracts diagramName from URL params
- Renders DiagramViewer widget

## Import Aliases

```typescript
@app/*      -> src/app/*
@pages/*    -> src/pages/*
@widgets/*  -> src/widgets/*
@features/* -> src/features/*
@entities/* -> src/entities/*
@shared/*   -> src/shared/*
```

## Key Principles

1. **Unidirectional imports**: Lower layers cannot import from higher layers
2. **Public API**: Each slice exports through index.ts
3. **Isolation**: Business logic in entities, not in shared
4. **Composition**: Widgets compose features, features use entities
5. **Type safety**: Full TypeScript coverage

## Data Flow

1. User navigates to `/diagram-name`
2. DiagramPage extracts name from route
3. DiagramViewer renders BackButton + DiagramRenderer
4. DiagramRenderer uses useDiagramRenderer hook
5. Hook fetches diagram via entities/diagram API
6. Hook subscribes to Socket.IO for updates
7. SvgViewer displays SVG with zoom/pan/navigation
8. User clicks on diagram element → navigate to new diagram
