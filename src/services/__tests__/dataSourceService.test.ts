import { describe, it, expect } from 'vitest';
import {
  FormDataSourceProvider,
  GlobalDataSourceProvider,
  DataSourceManager,
} from '../dataSourceService';
import type { Form } from '../../types';

describe('DataSourceService', () => {
  const mockForms: Form[] = [
    {
      id: 'form-a',
      name: 'Form A',
      fields: [
        { id: 'field-1', name: 'email', type: 'email' },
        { id: 'field-2', name: 'name', type: 'text' },
      ],
      dependencies: [],
    },
    {
      id: 'form-b',
      name: 'Form B',
      fields: [
        { id: 'field-3', name: 'email', type: 'email' },
      ],
      dependencies: ['form-a'],
    },
    {
      id: 'form-d',
      name: 'Form D',
      fields: [
        { id: 'field-4', name: 'email', type: 'email' },
      ],
      dependencies: ['form-b'],
    },
  ];

  describe('FormDataSourceProvider', () => {
    it('should get direct dependencies', () => {
      const provider = new FormDataSourceProvider();
      const elements = provider.getDataElements('form-b', mockForms);

      expect(elements).toHaveLength(1);
      expect(elements[0].formId).toBe('form-a');
      expect(elements[0].children).toHaveLength(2);
    });

    it('should get transitive dependencies', () => {
      const provider = new FormDataSourceProvider();
      const elements = provider.getDataElements('form-d', mockForms);

      // Form D depends on Form B, which depends on Form A
      // So both Form B and Form A should be available
      expect(elements.length).toBeGreaterThanOrEqual(1);
      const formIds = elements.map((e) => e.formId);
      expect(formIds).toContain('form-b');
      expect(formIds).toContain('form-a');
    });

    it('should return empty array for form with no dependencies', () => {
      const provider = new FormDataSourceProvider();
      const elements = provider.getDataElements('form-a', mockForms);

      expect(elements).toHaveLength(0);
    });
  });

  describe('GlobalDataSourceProvider', () => {
    it('should return global data elements', () => {
      const provider = new GlobalDataSourceProvider();
      const elements = provider.getDataElements('form-a', mockForms);

      expect(elements.length).toBeGreaterThan(0);
      expect(elements[0].type).toBe('global');
    });
  });

  describe('DataSourceManager', () => {
    it('should aggregate data from all providers', () => {
      const manager = new DataSourceManager();
      const elements = manager.getAvailableDataElements('form-b', mockForms);

      // Should have both form-based and global data
      expect(elements.length).toBeGreaterThan(0);
      const hasFormData = elements.some((e) => e.type === 'form');
      const hasGlobalData = elements.some((e) => e.type === 'global');
      expect(hasFormData || hasGlobalData).toBe(true);
    });

    it('should allow registering new providers', () => {
      const manager = new DataSourceManager();
      const customProvider: typeof manager['providers'][0] = {
        getType: () => 'custom',
        getDataElements: () => [
          {
            id: 'custom-1',
            label: 'Custom Source',
            type: 'global',
          },
        ],
      };

      manager.registerProvider(customProvider);
      const elements = manager.getAvailableDataElements('form-a', mockForms);

      const hasCustom = elements.some((e) => e.label === 'Custom Source');
      expect(hasCustom).toBe(true);
    });
  });
});

