import { useState, useEffect } from 'react';
import { fetchFormGraph } from '../services/api';
import type { FormGraph } from '../types';

export function useFormGraph() {
  const [formGraph, setFormGraph] = useState<FormGraph | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchFormGraph()
      .then((data) => {
        setFormGraph(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to fetch form graph');
        setLoading(false);
      });
  }, []);

  return { formGraph, loading, error };
}

