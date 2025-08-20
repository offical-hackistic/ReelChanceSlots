import React, { useState } from 'react';

function Login({ setToken, setBalance, setUsername }) {
  const [username, setU] = useState('');
  const [password, setP] = useState('');

  const login = async () => {
    const res = await fetch('http://localhost:4000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    if (res.ok) {
      const data = await res.json();
      setToken(data.token);
      setBalance(data.balance);
      setUsername(username);
    }
  };

  return (
    <div className="login">
      <h2>Casino Login</h2>
      <input placeholder="Username" value={username} onChange={e => setU(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e => setP(e.target.value)} />
      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;
