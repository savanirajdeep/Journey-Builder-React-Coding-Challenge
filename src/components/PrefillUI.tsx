import React, { useState } from 'react';
import type { Form, FormField } from '../types';
import { usePrefillConfig } from '../hooks/usePrefillConfig';
import { DataSourceModal } from './DataSourceModal';
import './PrefillUI.css';

interface PrefillUIProps {
  form: Form;
  allForms: Form[];
}

export const PrefillUI: React.FC<PrefillUIProps> = ({ form, allForms }) => {
  const { config, addMapping, removeMapping, toggleEnabled } =
    usePrefillConfig(form.id);
  const [selectedField, setSelectedField] = useState<FormField | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleFieldClick = (field: FormField) => {
    setSelectedField(field);
    setIsModalOpen(true);
  };

  const handleModalSelect = (dataSource: {
    type: 'form' | 'global';
    formId?: string;
    fieldId: string;
    sourceName: string;
  }) => {
    if (selectedField) {
      addMapping(selectedField.id, dataSource);
    }
    setIsModalOpen(false);
    setSelectedField(null);
  };

  const handleClearMapping = (fieldId: string) => {
    removeMapping(fieldId);
  };

  const getMappingForField = (fieldId: string) => {
    return config.mappings.find((m) => m.fieldId === fieldId);
  };

  const getFieldDisplayName = (field: FormField) => {
    const mapping = getMappingForField(field.id);
    if (mapping) {
      return `${field.name}: ${mapping.dataSource.sourceName}`;
    }
    return field.name;
  };

  return (
    <div className="prefill-ui">
      <div className="prefill-header">
        <div>
          <h3>Prefill</h3>
          <p className="prefill-subtitle">Prefill fields for this form</p>
        </div>
        <label className="toggle-switch">
          <input
            type="checkbox"
            checked={config.enabled}
            onChange={toggleEnabled}
          />
          <span className="toggle-slider"></span>
        </label>
      </div>

      <div className="prefill-fields">
        {form.fields.map((field) => {
          const mapping = getMappingForField(field.id);
          const hasMapping = !!mapping;

          return (
            <div
              key={field.id}
              className={`prefill-field ${hasMapping ? 'has-mapping' : ''}`}
              onClick={() => handleFieldClick(field)}
            >
              <div className="prefill-field-content">
                <span className="field-icon">🗄️</span>
                <span className="field-name">
                  {getFieldDisplayName(field)}
                </span>
              </div>
              {hasMapping && (
                <button
                  className="clear-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClearMapping(field.id);
                  }}
                  aria-label="Clear prefill mapping"
                >
                  ×
                </button>
              )}
            </div>
          );
        })}
      </div>

      {isModalOpen && selectedField && (
        <DataSourceModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedField(null);
          }}
          onSelect={handleModalSelect}
          formId={form.id}
          allForms={allForms}
        />
      )}
    </div>
  );
};

