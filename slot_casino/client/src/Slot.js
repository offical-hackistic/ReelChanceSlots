import React, { useState } from 'react';
import './slot.css';

function Slot({ token, balance, setBalance }) {
  const [bet, setBet] = useState(1);
  const [result, setResult] = useState(null);
  const [spinning, setSpinning] = useState(false);

  const spin = async () => {
    setSpinning(true);
    const res = await fetch('http://localhost:4000/spin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': token },
      body: JSON.stringify({ bet })
    });
    if (res.ok) {
      const data = await res.json();
      setResult(data);
      setBalance(data.balance);
    }
    setTimeout(() => setSpinning(false), 1000);
  };

  return (
    <div className="slot">
      <h2>Balance: ${balance.toFixed(2)}</h2>
      <input type="number" value={bet} min="0.01" max="100" step="0.01" onChange={e => setBet(Number(e.target.value))} />
      <button onClick={spin} disabled={spinning}>Spin</button>
      <div className={`reels ${spinning ? 'spinning' : ''}`}>
        <div className="reel">🍒</div>
        <div className="reel">🍋</div>
        <div className="reel">🔔</div>
      </div>
      {result && <p>{result.result} - Won ${result.payout.toFixed(2)}</p>}
    </div>
  );
}

export default Slot;
