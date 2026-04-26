import React, { useState, useEffect } from 'react';
import { fetchRelease, updateRelease, deleteRelease } from '../api/releases';
import { STEPS } from '../App';
import ConfirmDialog from './ConfirmDialog';

const ReleaseDetail = ({ releaseId, onNavigate }) => {
  const [release, setRelease] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [infoDraft, setInfoDraft] = useState('');
  const [stepsDraft, setStepsDraft] = useState({});
  const [savingInfo, setSavingInfo] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3000);
  };

  useEffect(() => {
    loadRelease();
  }, [releaseId]);

  const loadRelease = async () => {
    try {
      const data = await fetchRelease(releaseId);
      setRelease(data);
      setInfoDraft(data.additional_info || '');
      setStepsDraft(data.steps_state || {});
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteRelease(releaseId);
      onNavigate('list');
    } catch (err) {
      showToast(err.message, 'error');
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
    }
  };

  const handleStepToggle = (stepId, completed) => {
    setStepsDraft(prev => ({ ...prev, [stepId]: completed }));
  };

  const handleSaveInfo = async () => {
    setSavingInfo(true);
    try {
      const updated = await updateRelease(releaseId, { additional_info: infoDraft, steps_state: stepsDraft });
      setRelease(updated);
      showToast('Changes saved!');
    } catch (err) {
      showToast('Failed to save: ' + err.message, 'error');
    } finally {
      setSavingInfo(false);
    }
  };

  if (loading) return (
    <div className="card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
      <div className="spinner"></div>
      <div style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Loading release...</div>
    </div>
  );
  if (error) return <div className="card" style={{ color: 'red', textAlign: 'center' }}>{error}</div>;
  if (!release) return <div className="card" style={{ textAlign: 'center' }}>Release not found</div>;

  return (
    <div className="card">
      <div className="flex-between" style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <div className="breadcrumb">
          <span className="nav-link" onClick={() => onNavigate('list')}>All releases</span>
          <span>&gt;</span>
          <span style={{ color: '#1a1a1a' }}>{release.name}</span>
        </div>
        <button className="btn btn-secondary" onClick={() => setIsDeleteDialogOpen(true)}>Delete 🗑</button>
      </div>

      <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Release</label>
          <div style={{ padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '4px', background: '#f8f9fa' }}>{release.name}</div>
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Date</label>
          <div style={{ padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '4px', background: '#f8f9fa' }}>
            {new Date(release.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
        </div>
      </div>

      <ul className="checklist">
        {STEPS.map(step => (
          <li key={step.id} className="checklist-item">
            <input 
              type="checkbox" 
              id={step.id}
              checked={!!stepsDraft?.[step.id]}
              onChange={(e) => handleStepToggle(step.id, e.target.checked)}
            />
            <label htmlFor={step.id}>{step.label}</label>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: '2rem' }}>
        <label>Additional remarks / tasks</label>
        <textarea 
          placeholder="Please enter any other important notes for the release"
          value={infoDraft}
          onChange={(e) => setInfoDraft(e.target.value)}
        />
        <div style={{ textAlign: 'right', marginTop: '1rem' }}>
          <button className="btn" onClick={handleSaveInfo} disabled={savingInfo}>
            {savingInfo ? <><div className="spinner-small"></div> Saving...</> : 'Save ✓'}
          </button>
        </div>
      </div>

      <div className={`toast ${toast.type} ${toast.show ? 'show' : ''}`}>
        {toast.message}
      </div>

      <ConfirmDialog 
        isOpen={isDeleteDialogOpen}
        title="Delete Release"
        message={`Are you sure you want to delete ${release.name}? This cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setIsDeleteDialogOpen(false)}
        isDeleting={isDeleting}
      />
    </div>
  );
};

export default ReleaseDetail;
