// Core types for the Journey Builder application

export interface FormField {
  id: string;
  name: string;
  type: string;
}

export interface Form {
  id: string;
  name: string;
  fields: FormField[];
  dependencies?: string[]; // IDs of forms this form depends on
}

export interface FormGraph {
  forms: Form[];
}

export interface PrefillMapping {
  fieldId: string;
  dataSource: DataSource;
}

export interface DataSource {
  type: 'form' | 'global';
  formId?: string; // For form-based sources
  fieldId: string;
  sourceName: string; // Display name like "Form A.email"
}

export interface FormPrefillConfig {
  formId: string;
  enabled: boolean;
  mappings: PrefillMapping[];
}

// For the modal - represents available data elements
export interface DataElement {
  id: string;
  label: string;
  type: 'form' | 'global';
  formId?: string;
  fieldId?: string;
  children?: DataElement[]; // For nested structures
}

