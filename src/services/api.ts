import type { FormGraph, Form } from '../types';

/**
 * API service for fetching form data
 * This would typically connect to the actual endpoint, but for now
 * we'll use mock data that matches the expected structure
 */

const MOCK_API_BASE = 'https://api.example.com'; // Replace with actual endpoint

/**
 * Fetches the form graph from the action-blueprint-graph-get endpoint
 * For this implementation, we'll use mock data that represents the DAG structure
 */
export async function fetchFormGraph(): Promise<FormGraph> {
  // In a real implementation, this would be:
  // const response = await fetch(`${MOCK_API_BASE}/action-blueprint-graph-get`);
  // return response.json();
  
  // Mock data representing the DAG from the requirements:
  // Form A -> Form B -> Form D
  // Form A -> Form C -> Form E
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        forms: [
          {
            id: 'form-a',
            name: 'Form A',
            fields: [
              { id: 'form-a-email', name: 'email', type: 'email' },
              { id: 'form-a-name', name: 'name', type: 'text' },
              { id: 'form-a-notes', name: 'notes', type: 'textarea' },
            ],
            dependencies: [],
          },
          {
            id: 'form-b',
            name: 'Form B',
            fields: [
              { id: 'form-b-email', name: 'email', type: 'email' },
              { id: 'form-b-dynamic-checkbox', name: 'dynamic_checkbox_group', type: 'checkbox' },
              { id: 'form-b-dynamic-object', name: 'dynamic_object', type: 'object' },
              { id: 'form-b-multi-select', name: 'multi_select', type: 'select' },
            ],
            dependencies: ['form-a'],
          },
          {
            id: 'form-c',
            name: 'Form C',
            fields: [
              { id: 'form-c-email', name: 'email', type: 'email' },
              { id: 'form-c-name', name: 'name', type: 'text' },
            ],
            dependencies: ['form-a'],
          },
          {
            id: 'form-d',
            name: 'Form D',
            fields: [
              { id: 'form-d-email', name: 'email', type: 'email' },
              { id: 'form-d-dynamic-checkbox', name: 'dynamic_checkbox_group', type: 'checkbox' },
              { id: 'form-d-dynamic-object', name: 'dynamic_object', type: 'object' },
            ],
            dependencies: ['form-b'],
          },
          {
            id: 'form-e',
            name: 'Form E',
            fields: [
              { id: 'form-e-email', name: 'email', type: 'email' },
              { id: 'form-e-name', name: 'name', type: 'text' },
            ],
            dependencies: ['form-c'],
          },
        ],
      });
    }, 500); // Simulate network delay
  });
}

/**
 * Gets a form by ID
 */
export function getFormById(forms: Form[], formId: string): Form | undefined {
  return forms.find((form) => form.id === formId);
}

