import React, { useState, useEffect } from 'react';
import "../../styles/global.css";

function ServiceManagement() {
  const [services, setServices] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/services', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(() => setError('Failed to load services'));
  }, []);

  const updateStatus = async (id, action) => {
    if (!window.confirm(`Are you sure you want to ${action} this service?`)) return;
    setLoadingId(id);
    setError('');
    try {
      const res = await fetch(`http://localhost:5000/api/services/${id}/${action}`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      if (!res.ok) throw new Error();
      setServices(services => services.map(s =>
        s.id === id ? { ...s, status: action === 'approve' ? 'approved' : 'rejected' } : s
      ));
    } catch {
      setError('Failed to update service status');
    }
    setLoadingId(null);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Service Management</h2>
      {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
      <table style={{ width: '100%', background: '#fff', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', marginTop: '1rem' }}>
        <thead>
          <tr style={{ background: '#f5f5f5' }}>
            <th style={{ padding: '0.75rem' }}>Service Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.map(service => (
            <tr key={service.id}>
              <td style={{ padding: '0.75rem' }}>{service.name}</td>
              <td>{service.status}</td>
              <td>
                <button
                  style={{
                    background: '#2ecc40',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '5px',
                    padding: '0.5rem 1rem',
                    marginRight: '0.5rem',
                    cursor: 'pointer',
                    opacity: service.status === 'approved' ? 0.5 : 1
                  }}
                  onClick={() => updateStatus(service.id, 'approve')}
                  disabled={loadingId === service.id || service.status === 'approved'}
                >
                  {loadingId === service.id && service.status !== 'approved' ? 'Processing...' : 'Approve'}
                </button>
                <button
                  style={{
                    background: '#e74c3c',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '5px',
                    padding: '0.5rem 1rem',
                    cursor: 'pointer',
                    opacity: service.status === 'rejected' ? 0.5 : 1
                  }}
                  onClick={() => updateStatus(service.id, 'reject')}
                  disabled={loadingId === service.id || service.status === 'rejected'}
                >
                  {loadingId === service.id && service.status !== 'rejected' ? 'Processing...' : 'Reject'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ServiceManagement;