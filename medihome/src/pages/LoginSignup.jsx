import React, { useState } from 'react';
import "../styles/global.css";

function LoginSignup({ setRole }) {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setLocalRole] = useState('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Mock login/signup
  const handleSubmit = (e) => {
    e.preventDefault();
    setRole(role); // Set global role
  };

  return (
    <div className={styles.container}>
      <div className={styles.toggle}>
        <button onClick={() => setIsLogin(true)} className={isLogin ? styles.active : ''}>Login</button>
        <button onClick={() => setIsLogin(false)} className={!isLogin ? styles.active : ''}>Signup</button>
      </div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} />
        </label>
        <label>
          Password
          <input type="password" required value={password} onChange={e => setPassword(e.target.value)} />
        </label>
        <label>
          Role
          <select value={role} onChange={e => setLocalRole(e.target.value)}>
            <option value="patient">Patient</option>
            <option value="provider">Provider</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <div className={styles.note}>
          <small>Passwords are stored as <b>hashed</b> (e.g., <code>$2a$10$abc123...</code>)</small>
        </div>
        <button type="submit">{isLogin ? 'Login' : 'Signup'}</button>
      </form>
      <div className={styles.emailVerify}>
        <small>Email verification placeholder</small>
      </div>
    </div>
  );
}

export default LoginSignup;