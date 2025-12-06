import React, { useState, useMemo } from 'react';
import type { Form, DataElement } from '../types';
import { dataSourceManager } from '../services/dataSourceService';
import './DataSourceModal.css';

interface DataSourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (dataSource: {
    type: 'form' | 'global';
    formId?: string;
    fieldId: string;
    sourceName: string;
  }) => void;
  formId: string;
  allForms: Form[];
}

export const DataSourceModal: React.FC<DataSourceModalProps> = ({
  isOpen,
  onClose,
  onSelect,
  formId,
  allForms,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [selectedElement, setSelectedElement] = useState<DataElement | null>(
    null
  );

  const availableData = useMemo(() => {
    return dataSourceManager.getAvailableDataElements(formId, allForms);
  }, [formId, allForms]);

  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return availableData;

    const query = searchQuery.toLowerCase();
    const filterElements = (elements: DataElement[]): DataElement[] => {
      return elements
        .map((el) => {
          const matches = el.label.toLowerCase().includes(query);
          const filteredChildren = el.children
            ? filterElements(el.children)
            : undefined;

          if (matches || (filteredChildren && filteredChildren.length > 0)) {
            return {
              ...el,
              children: filteredChildren,
            };
          }
          return null;
        })
        .filter((el): el is DataElement => el !== null);
    };

    return filterElements(availableData);
  }, [availableData, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleElementClick = (element: DataElement) => {
    if (element.children && element.children.length > 0) {
      toggleExpand(element.id);
    } else if (element.fieldId || element.type === 'global') {
      // This is a selectable element
      setSelectedElement(element);
    }
  };

  const handleSelect = () => {
    if (selectedElement) {
      const form = allForms.find((f) => f.id === selectedElement.formId);
      const field = form?.fields.find((f) => f.id === selectedElement.fieldId);

      let sourceName = '';
      if (selectedElement.type === 'form' && form && field) {
        sourceName = `${form.name}.${field.name}`;
      } else if (selectedElement.type === 'global') {
        sourceName = selectedElement.label;
      }

      onSelect({
        type: selectedElement.type,
        formId: selectedElement.formId,
        fieldId: selectedElement.fieldId || selectedElement.id,
        sourceName,
      });
    }
  };

  if (!isOpen) return null;

  const renderElement = (element: DataElement, level: number = 0): React.ReactNode => {
    const isExpanded = expandedItems.has(element.id);
    const hasChildren = element.children && element.children.length > 0;
    const isSelectable = !hasChildren && (element.fieldId || element.type === 'global');
    const isSelected = selectedElement?.id === element.id;

    return (
      <div key={element.id}>
        <div
          className={`data-element ${isSelectable ? 'selectable' : ''} ${
            isSelected ? 'selected' : ''
          }`}
          style={{ paddingLeft: `${level * 20 + 12}px` }}
          onClick={() => handleElementClick(element)}
        >
          {hasChildren && (
            <span className="expand-icon">
              {isExpanded ? '▼' : '▶'}
            </span>
          )}
          <span className="element-label">{element.label}</span>
        </div>
        {hasChildren && isExpanded && (
          <div className="element-children">
            {element.children!.map((child) => renderElement(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Select data element to map</h3>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-left">
            <div className="search-section">
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
            <div className="data-section">
              <div className="section-label">Available data</div>
              <div className="data-list">
                {filteredData.map((element) => renderElement(element))}
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>
            CANCEL
          </button>
          <button
            className="btn-select"
            onClick={handleSelect}
            disabled={!selectedElement}
          >
            SELECT
          </button>
        </div>
      </div>
    </div>
  );
};

