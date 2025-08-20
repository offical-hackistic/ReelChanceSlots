import React, { useEffect, useState } from 'react';

function Admin({ token }) {
  const [rtp, setRtp] = useState(95);
  const [bonus, setBonus] = useState(0);

  useEffect(() => {
    fetch('http://localhost:4000/settings', { headers: { Authorization: token } })
      .then(res => res.json())
      .then(data => { setRtp(data.rtp); setBonus(data.bonus); });
  }, [token]);

  const save = () => {
    fetch('http://localhost:4000/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: token },
      body: JSON.stringify({ rtp, bonus })
    });
  };

  return (
    <div className="admin">
      <h2>Admin Panel</h2>
      <label>RTP %: <input type="number" value={rtp} onChange={e => setRtp(Number(e.target.value))} /></label>
      <label>Bonus: <input type="number" value={bonus} onChange={e => setBonus(Number(e.target.value))} /></label>
      <button onClick={save}>Save</button>
    </div>
  );
}

export default Admin;
