import type { Form, DataElement } from '../types';

/**
 * Extensible data source service
 * This service provides a way to get available data sources for prefilling forms
 * The design allows easy addition of new data source types without code changes
 */

export interface DataSourceProvider {
  getDataElements(formId: string, allForms: Form[]): DataElement[];
  getType(): string;
}

/**
 * Provider for form-based data sources (direct and transitive dependencies)
 */
export class FormDataSourceProvider implements DataSourceProvider {
  getType(): string {
    return 'form';
  }

  getDataElements(formId: string, allForms: Form[]): DataElement[] {
    const form = allForms.find((f) => f.id === formId);
    if (!form) return [];

    // Get all forms that this form depends on (directly and transitively)
    const dependentForms = this.getDependentForms(formId, allForms);

    return dependentForms.map((depForm) => ({
      id: `form-${depForm.id}`,
      label: depForm.name,
      type: 'form' as const,
      formId: depForm.id,
      children: depForm.fields.map((field) => ({
        id: `${depForm.id}-${field.id}`,
        label: field.name,
        type: 'form' as const,
        formId: depForm.id,
        fieldId: field.id,
      })),
    }));
  }

  /**
   * Gets all forms that the given form depends on (directly and transitively)
   */
  private getDependentForms(formId: string, allForms: Form[]): Form[] {
    const form = allForms.find((f) => f.id === formId);
    if (!form || !form.dependencies || form.dependencies.length === 0) {
      return [];
    }

    const dependentForms: Form[] = [];
    const visited = new Set<string>();

    const traverse = (currentFormId: string) => {
      if (visited.has(currentFormId)) return;
      visited.add(currentFormId);

      const currentForm = allForms.find((f) => f.id === currentFormId);
      if (!currentForm || !currentForm.dependencies) return;

      currentForm.dependencies.forEach((depId) => {
        const depForm = allForms.find((f) => f.id === depId);
        if (depForm) {
          dependentForms.push(depForm);
          traverse(depId); // Recursively get transitive dependencies
        }
      });
    };

    form.dependencies.forEach((depId) => traverse(depId));
    return dependentForms;
  }
}

/**
 * Provider for global data sources
 */
export class GlobalDataSourceProvider implements DataSourceProvider {
  getType(): string {
    return 'global';
  }

  getDataElements(_formId: string, _allForms: Form[]): DataElement[] {
    // Mock global data sources
    // In a real implementation, these would come from an API
    return [
      {
        id: 'global-action-properties',
        label: 'Action Properties',
        type: 'global',
        children: [
          { id: 'global-action-id', label: 'id', type: 'global' },
          { id: 'global-action-name', label: 'name', type: 'global' },
          { id: 'global-action-status', label: 'status', type: 'global' },
        ],
      },
      {
        id: 'global-client-org',
        label: 'Client Organisation Properties',
        type: 'global',
        children: [
          { id: 'global-org-id', label: 'organisation_id', type: 'global' },
          { id: 'global-org-name', label: 'organisation_name', type: 'global' },
        ],
      },
    ];
  }
}

/**
 * Data source manager that aggregates all providers
 * This is the extensible part - new providers can be registered here
 */
export class DataSourceManager {
  private providers: DataSourceProvider[] = [];

  constructor() {
    // Register default providers
    this.registerProvider(new FormDataSourceProvider());
    this.registerProvider(new GlobalDataSourceProvider());
  }

  /**
   * Register a new data source provider
   * This allows extending the system with new data source types
   */
  registerProvider(provider: DataSourceProvider): void {
    this.providers.push(provider);
  }

  /**
   * Get all available data elements for a form
   */
  getAvailableDataElements(formId: string, allForms: Form[]): DataElement[] {
    return this.providers.flatMap((provider) =>
      provider.getDataElements(formId, allForms)
    );
  }
}

// Export singleton instance
export const dataSourceManager = new DataSourceManager();

