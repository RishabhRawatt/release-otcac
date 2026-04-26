import React, { useState } from 'react';
import { createRelease } from '../api/releases';

const CreateRelease = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    additional_info: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      // Need valid ISO string, HTML date input gives YYYY-MM-DD
      const dateIso = new Date(formData.date).toISOString();
      const payload = { ...formData, date: dateIso };
      const newRelease = await createRelease(payload);
      onNavigate('detail', newRelease.id);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="flex-between" style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <div className="breadcrumb">
          <span className="nav-link" onClick={() => onNavigate('list')}>All releases</span>
          <span>&gt;</span>
          <span style={{ color: '#1a1a1a' }}>New Release</span>
        </div>
      </div>

      {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Release Name *</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            required 
            value={formData.name} 
            onChange={handleChange} 
            placeholder="e.g. Version 1.0.1"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="date">Release Date *</label>
          <input 
            type="date" 
            id="date" 
            name="date" 
            required 
            value={formData.date} 
            onChange={handleChange} 
          />
        </div>

        <div className="form-group">
          <label htmlFor="additional_info">Additional Remarks / Tasks</label>
          <textarea 
            id="additional_info" 
            name="additional_info" 
            value={formData.additional_info} 
            onChange={handleChange} 
            placeholder="Any initial notes..."
          />
        </div>

        <div style={{ textAlign: 'right', marginTop: '1rem' }}>
          <button type="button" className="btn btn-secondary" style={{ marginRight: '1rem' }} onClick={() => onNavigate('list')}>Cancel</button>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? <><div className="spinner-small"></div> Saving...</> : 'Save ✓'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateRelease;
