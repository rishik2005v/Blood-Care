import React from 'react';
import { useNavigate } from 'react-router-dom';
import './da.css';

const Donor = () => {
  const navigate = useNavigate();

  const handleDonate = () => {
    navigate('/hospitals/donor');
  };

  return (
    <div className="donor-page">
      <h2>Ready to Donate?</h2>
      <button onClick={handleDonate}>Find Nearby Hospitals</button>
    </div>
  );
};

export default Donor;