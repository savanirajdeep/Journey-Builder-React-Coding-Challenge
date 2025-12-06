# Journey Builder - Form Prefill Application

A React + TypeScript application for managing form prefill configurations in a node-based journey builder system. This application allows users to configure how form fields are prefilled using data from upstream forms or global data sources.

## Features

- **Form List Display**: View all available forms from the form graph
- **Prefill Configuration**: Configure prefill mappings for form fields
- **Multiple Data Sources**: Support for:
  - Direct form dependencies (e.g., Form D depends on Form B)
  - Transitive form dependencies (e.g., Form D transitively depends on Form A through Form B)
  - Global data sources (Action Properties, Client Organisation Properties)
- **Extensible Architecture**: Easy to add new data source types without code changes

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in the terminal).

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Running Tests

```bash
npm test
```

## Project Structure

```
src/
├── components/          # React components
│   ├── FormList.tsx    # List of forms
│   ├── PrefillUI.tsx   # Prefill configuration UI
│   └── DataSourceModal.tsx  # Modal for selecting data sources
├── hooks/              # Custom React hooks
│   ├── useFormGraph.ts # Hook for fetching form graph
│   └── usePrefillConfig.ts  # Hook for managing prefill config
├── services/           # Business logic and API services
│   ├── api.ts          # API service for fetching forms
│   └── dataSourceService.ts  # Extensible data source system
├── types.ts            # TypeScript type definitions
├── App.tsx             # Main application component
└── main.tsx            # Application entry point
```

## Extending the Application

### Adding a New Data Source Type

The application uses an extensible data source provider system. To add a new data source type:

1. **Create a new provider class** that implements the `DataSourceProvider` interface:

```typescript
import { DataSourceProvider } from '../services/dataSourceService';
import type { Form, DataElement } from '../types';

export class CustomDataSourceProvider implements DataSourceProvider {
  getType(): string {
    return 'custom';
  }

  getDataElements(formId: string, allForms: Form[]): DataElement[] {
    // Return your custom data elements
    return [
      {
        id: 'custom-1',
        label: 'Custom Data Source',
        type: 'global', // or 'form'
        // ... other properties
      },
    ];
  }
}
```

2. **Register the provider** in `src/services/dataSourceService.ts`:

```typescript
import { dataSourceManager } from './dataSourceService';
import { CustomDataSourceProvider } from './CustomDataSourceProvider';

// Register the new provider
dataSourceManager.registerProvider(new CustomDataSourceProvider());
```

That's it! The new data source will automatically appear in the data source modal for all forms.

### Key Design Patterns

1. **Provider Pattern**: The data source system uses a provider pattern, making it easy to add new data source types without modifying existing code.

2. **Separation of Concerns**: 
   - Components handle UI rendering
   - Hooks manage state and side effects
   - Services contain business logic and API calls

3. **Type Safety**: Full TypeScript support ensures type safety throughout the application.

4. **Composability**: React components are designed to be composable and reusable.

## API Integration

The application currently uses mock data. To integrate with the actual API:

1. Update the `MOCK_API_BASE` constant in `src/services/api.ts`
2. Replace the mock implementation in `fetchFormGraph()` with actual API calls:

```typescript
export async function fetchFormGraph(): Promise<FormGraph> {
  const response = await fetch(`${API_BASE}/action-blueprint-graph-get`);
  if (!response.ok) {
    throw new Error('Failed to fetch form graph');
  }
  return response.json();
}
```

## Testing

The project includes unit tests for the data source service. Tests are located in `src/services/__tests__/`.

To add more tests:
- Create test files with `.test.ts` or `.test.tsx` extension
- Use Vitest testing framework (already configured)
- Run tests with `npm test`

## Code Quality

The project follows these practices:
- **TypeScript**: Strict type checking enabled
- **ESLint**: Code linting configured
- **Modern React**: Uses React hooks and functional components
- **Clean Code**: Clear separation of concerns, readable variable names

## Browser Support

The application supports modern browsers that support ES2020 features.

## License

This project is part of a coding assessment.

