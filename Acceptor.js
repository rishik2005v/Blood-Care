import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Acceptor.css';

const Acceptor = () => {
  const [blood, setBlood] = useState('');
  const navigate = useNavigate();

  const handleSelect = () => {
    if (blood) {
      navigate(`/hospitals/${blood}`);
    } else {
      alert('Please select a blood group');
    }
  };

  return (
    <div className="acceptor-page">
      <h2>Select Blood Group</h2>
      <select value={blood} onChange={(e) => setBlood(e.target.value)}>
        <option value="">-- Select --</option>
        <option value="A+">A+</option>
        <option value="A-">A-</option>
        <option value="B+">B+</option>
        <option value="B-">B-</option>
        <option value="O+">O+</option>
        <option value="O-">O-</option>
        <option value="AB+">AB+</option>
        <option value="AB-">AB-</option>
      </select>
      <button onClick={handleSelect}>Find Hospitals</button>
    </div>
  );
};

export default Acceptor;