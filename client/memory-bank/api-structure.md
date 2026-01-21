# API Structure

## Принципы организации API

1. **API как хуки** - Все API вызовы оформлены как React хуки
2. **Один файл - один хук** - Каждый хук в отдельном файле
3. **Локализация API** - API находится в том feature, который его использует
4. **Переиспользование через экспорт** - Если API нужен в других местах, экспортируется через index.ts

## Features API

### diagram-renderer/api

**Расположение**: `features/diagram-renderer/api/`

**Хуки**:

#### useFetchDiagramSvg

- **Файл**: `useFetchDiagramSvg.ts`
- **Назначение**: Загрузка SVG содержимого диаграммы
- **Параметры**: `diagramName: string`
- **Возвращает**: `{ svg: string | null, loading: boolean, error: Error | null }`
- **Особенности**:
  - Автоматическая загрузка при изменении diagramName
  - Отмена запроса при размонтировании
  - Обработка ошибок

#### useFetchDiagramParent

- **Файл**: `useFetchDiagramParent.ts`
- **Назначение**: Получение имени родительской диаграммы
- **Параметры**: `diagramName: string`
- **Возвращает**: `{ parent: string | null, loading: boolean, error: Error | null }`
- **Особенности**:
  - Автоматическая загрузка при изменении diagramName
  - Отмена запроса при размонтировании
  - Обработка ошибок

**Константы**:

- `API_URL` - базовый URL для API запросов (из переменной окружения или localhost:3001)

**Экспорт**: Все хуки и константы экспортируются через `api/index.ts` и доступны из `features/diagram-renderer`

## Widgets API

### diagram-viewer/api

**Расположение**: `widgets/diagram-viewer/api/diagramSocket/`

**Хуки**:

#### useDiagramSocket

- **Файл**: `useDiagramSocket.ts`
- **Назначение**: WebSocket подключение для real-time обновлений
- **Параметры**: `onUpdate: () => void`
- **Возвращает**: `void`
- **Особенности**:
  - Автоматическое подключение/отключение
  - Обработка событий 'diagram-updated'
  - Graceful cleanup при размонтировании

**Константы**:

- `socketUrl` - URL для Socket.IO подключения

## Backend API Endpoints

### GET /render/:diagramName

- **Назначение**: Получение SVG содержимого диаграммы
- **Параметры**: `diagramName` - имя диаграммы (путь)
- **Возвращает**: SVG строка
- **Статус коды**: 200 (успех), 404 (не найдено), 500 (ошибка)

### GET /parent/:diagramName

- **Назначение**: Получение имени родительской диаграммы
- **Параметры**: `diagramName` - имя диаграммы (путь)
- **Возвращает**: Строка с именем родителя или пустая строка
- **Статус коды**: 200 (успех), 404 (не найдено), 500 (ошибка)

### Socket.IO Events

#### diagram-updated

- **Направление**: Server → Client
- **Payload**: `{ diagramName: string }`
- **Назначение**: Уведомление о изменении диаграммы

## Паттерны использования

### Загрузка диаграммы в компоненте

```typescript
import { useFetchDiagramSvg } from '@features/diagram-renderer';

function MyComponent({ diagramName }: Props) {
  const { svg, loading, error } = useFetchDiagramSvg(diagramName);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return <SvgViewer svgContent={svg} />;
}
```

### Real-time обновления

```typescript
import { useDiagramSocket } from '../api/diagramSocket/useDiagramSocket';

function DiagramViewer() {
  const [key, setKey] = useState(0);

  useDiagramSocket(() => {
    setKey(prev => prev + 1);
  });

  return <DiagramRenderer key={key} />;
}
```

## Почему API в features, а не в entities?

**Entities** - это переиспользуемые бизнес-сущности (SvgViewer, BackButton, DiagramError). Они не должны знать об источнике данных.

**Features** - это законченные функциональности, которые могут иметь свой API. Если API используется только одной фичей, он должен быть внутри неё.

**Преимущества**:

- Локализация зависимостей
- Легче тестировать
- Проще рефакторить
- Соответствует принципам FSD
