import React, { useState } from 'react';
import { useFormGraph } from './hooks/useFormGraph';
import { FormList } from './components/FormList';
import { PrefillUI } from './components/PrefillUI';
import type { Form } from './types';
import './App.css';

function App() {
  const { formGraph, loading, error } = useFormGraph();
  const [selectedForm, setSelectedForm] = useState<Form | null>(null);

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner"></div>
        <p>Loading forms...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-error">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (!formGraph || formGraph.forms.length === 0) {
    return (
      <div className="app-error">
        <h2>No forms found</h2>
        <p>No forms are available to display.</p>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Journey Builder - Form Prefill</h1>
      </header>
      <div className="app-content">
        <FormList
          forms={formGraph.forms}
          onFormSelect={setSelectedForm}
          selectedFormId={selectedForm?.id}
        />
        <main className="app-main">
          {selectedForm ? (
            <PrefillUI form={selectedForm} allForms={formGraph.forms} />
          ) : (
            <div className="app-placeholder">
              <p>Select a form from the list to configure prefill mappings</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;

