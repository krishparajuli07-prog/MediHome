import React, { useState, useEffect } from 'react';
import "../../styles/global.css";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/users', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(() => setError('Failed to load users'));
  }, []);

  const toggleBan = async (id, currentStatus) => {
    if (!window.confirm(`Are you sure you want to ${currentStatus === 'active' ? 'ban' : 'unban'} this user?`)) return;
    setLoadingId(id);
    setError('');
    const endpoint = currentStatus === 'active' ? 'ban' : 'unban';
    try {
      const res = await fetch(`http://localhost:5000/api/users/${id}/${endpoint}`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      if (!res.ok) throw new Error();
      setUsers(users => users.map(u =>
        u.id === id ? { ...u, status: currentStatus === 'active' ? 'banned' : 'active' } : u
      ));
    } catch {
      setError('Failed to update user status');
    }
    setLoadingId(null);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>User Management</h2>
      {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
      <table style={{ width: '100%', background: '#fff', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', marginTop: '1rem' }}>
        <thead>
          <tr style={{ background: '#f5f5f5' }}>
            <th style={{ padding: '0.75rem' }}>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td style={{ padding: '0.75rem' }}>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.status}</td>
              <td>
                <button
                  style={{
                    background: user.status === 'active' ? '#e74c3c' : '#2ecc40',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '5px',
                    padding: '0.5rem 1rem',
                    cursor: 'pointer'
                  }}
                  disabled={loadingId === user.id}
                  onClick={() => toggleBan(user.id, user.status)}
                >
                  {loadingId === user.id ? 'Processing...' : user.status === 'active' ? 'Ban' : 'Unban'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserManagement;