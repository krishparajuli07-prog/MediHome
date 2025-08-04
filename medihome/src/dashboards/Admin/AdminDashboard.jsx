import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function StatCard({ title, value }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: '10px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
      padding: '1.5rem',
      minWidth: '180px',
      textAlign: 'center',
      margin: '0.5rem',
      flex: 1
    }}>
      <div style={{ fontSize: '1.1rem', color: '#888' }}>{title}</div>
      <div style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '0.5rem' }}>{value}</div>
    </div>
  );
}

function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    fetch('http://localhost:5000/api/admin/analytics', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch analytics');
        return res.json();
      })
      .then(data => {
        setAnalytics(data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to load analytics');
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: '2rem' }}>Loading analytics...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>{error}</div>;
  if (!analytics) return null;

  const chartData = {
    labels: analytics.labels,
    datasets: [
      {
        label: 'Bookings',
        data: analytics.bookingsTrend,
        borderColor: '#36a2eb',
        backgroundColor: 'rgba(54,162,235,0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '2rem' }}>Admin Dashboard</h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <StatCard title="Total Bookings" value={analytics.totalBookings} />
        <StatCard title="Revenue" value={`NPR ${analytics.revenue?.toLocaleString?.() ?? analytics.revenue}`} />
        <StatCard title="Active Users" value={analytics.activeUsers} />
        <StatCard title="System Uptime" value={analytics.uptime} />
      </div>
      <div style={{ background: '#fff', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', padding: '2rem', minHeight: '260px' }}>
        <h3 style={{ marginBottom: '1rem' }}>Bookings Trend</h3>
        <Line data={chartData} />
      </div>
    </div>
  );
}

export default AdminDashboard;