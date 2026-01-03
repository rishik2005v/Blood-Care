import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Role.css';

const ChooseRole = () => {
  const navigate = useNavigate();

  return (
    <div className="role-page">
      <h2>What do you want to do?</h2>
      <button onClick={() => navigate('/acceptor')}>Acceptor</button>
      <button onClick={() => navigate('/donor')}>Donor</button>
    </div>
  );
};

export default ChooseRole;