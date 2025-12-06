import React from 'react';
import type { Form } from '../types';
import './FormList.css';

interface FormListProps {
  forms: Form[];
  onFormSelect: (form: Form) => void;
  selectedFormId?: string;
}

export const FormList: React.FC<FormListProps> = ({
  forms,
  onFormSelect,
  selectedFormId,
}) => {
  return (
    <div className="form-list">
      <h2>Forms</h2>
      <ul className="form-list-items">
        {forms.map((form) => (
          <li
            key={form.id}
            className={`form-list-item ${
              selectedFormId === form.id ? 'selected' : ''
            }`}
            onClick={() => onFormSelect(form)}
          >
            <div className="form-list-item-header">
              <span className="form-icon">📋</span>
              <span className="form-name">{form.name}</span>
            </div>
            <div className="form-list-item-meta">
              {form.fields.length} field{form.fields.length !== 1 ? 's' : ''}
              {form.dependencies && form.dependencies.length > 0 && (
                <span className="dependencies">
                  • Depends on {form.dependencies.length} form
                  {form.dependencies.length !== 1 ? 's' : ''}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

