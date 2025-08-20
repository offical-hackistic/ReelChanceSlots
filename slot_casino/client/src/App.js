import React, { useState } from 'react';
import Login from './Login';
import Slot from './Slot';
import Admin from './Admin';

function App() {
  const [token, setToken] = useState(null);
  const [balance, setBalance] = useState(0);
  const [username, setUsername] = useState(null);

  if (!token) return <Login setToken={setToken} setBalance={setBalance} setUsername={setUsername} />;

  if (username === 'admin') return <Admin token={token} />;

  return <Slot token={token} balance={balance} setBalance={setBalance} />;
}

export default App;
