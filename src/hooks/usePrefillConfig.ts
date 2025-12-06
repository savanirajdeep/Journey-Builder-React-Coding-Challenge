import { useState, useCallback } from 'react';
import type { FormPrefillConfig, PrefillMapping, DataSource } from '../types';

/**
 * Hook for managing prefill configuration for a form
 */
export function usePrefillConfig(formId: string) {
  const [config, setConfig] = useState<FormPrefillConfig>({
    formId,
    enabled: true,
    mappings: [],
  });

  const addMapping = useCallback(
    (fieldId: string, dataSource: DataSource) => {
      setConfig((prev) => {
        // Remove existing mapping for this field if any
        const filteredMappings = prev.mappings.filter(
          (m) => m.fieldId !== fieldId
        );
        return {
          ...prev,
          mappings: [...filteredMappings, { fieldId, dataSource }],
        };
      });
    },
    []
  );

  const removeMapping = useCallback((fieldId: string) => {
    setConfig((prev) => ({
      ...prev,
      mappings: prev.mappings.filter((m) => m.fieldId !== fieldId),
    }));
  }, []);

  const toggleEnabled = useCallback(() => {
    setConfig((prev) => ({ ...prev, enabled: !prev.enabled }));
  }, []);

  return {
    config,
    addMapping,
    removeMapping,
    toggleEnabled,
  };
}

