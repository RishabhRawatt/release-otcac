import React, { useState, useEffect } from 'react';
import { fetchReleases, deleteRelease } from '../api/releases';
import ConfirmDialog from './ConfirmDialog';

const StatusBadge = ({ status }) => {
  return <span className={`badge badge-${status}`}>{status}</span>;
};

const ReleaseList = ({ onNavigate }) => {
  const [releases, setReleases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, id: null, name: '' });
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    loadReleases();
  }, []);

  const loadReleases = async () => {
    try {
      const data = await fetchReleases();
      setReleases(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const promptDelete = (id, name) => {
    setDeleteDialog({ isOpen: true, id, name });
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteRelease(deleteDialog.id);
      setDeleteDialog({ isOpen: false, id: null, name: '' });
      loadReleases();
    } catch (err) {
      alert(err.message);
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) return (
    <div className="card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
      <div className="spinner"></div>
      <div style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Loading releases...</div>
    </div>
  );
  if (error) return <div className="card" style={{ color: 'red', textAlign: 'center' }}>{error}</div>;

  return (
    <div className="card">
      <div className="flex-between" style={{ marginBottom: '1rem' }}>
        <span className="nav-link" style={{ cursor: 'default', color: '#888' }}>All releases</span>
        <button className="btn" onClick={() => onNavigate('create')}>New release ⊕</button>
      </div>
      
      <table>
        <thead>
          <tr>
            <th>Release</th>
            <th>Date</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {releases.map(release => (
            <tr key={release.id}>
              <td>{release.name}</td>
              <td>{new Date(release.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</td>
              <td><StatusBadge status={release.status} /></td>
              <td style={{ textAlign: 'right' }}>
                <button className="btn-icon" onClick={() => onNavigate('detail', release.id)} style={{ marginRight: '0.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                   View <span style={{ fontSize: '1.2em' }}>👁</span>
                </button>
                <button className="btn-icon" onClick={() => promptDelete(release.id, release.name)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                   Delete 🗑
                </button>
              </td>
            </tr>
          ))}
          {releases.length === 0 && (
            <tr>
              <td colSpan="4" style={{ textAlign: 'center', color: '#888' }}>No releases found. Create one!</td>
            </tr>
          )}
        </tbody>
      </table>

      <ConfirmDialog 
        isOpen={deleteDialog.isOpen}
        title="Delete Release"
        message={`Are you sure you want to delete ${deleteDialog.name}? This cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteDialog({ isOpen: false, id: null, name: '' })}
        isDeleting={isDeleting}
      />
    </div>
  );
};

export default ReleaseList;
