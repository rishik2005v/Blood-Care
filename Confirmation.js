// src/Components/RequestConfirmation.js
import React from 'react';
import './da.css'; // or create a new RequestConfirmation.css if preferred

const RequestConfirmation = () => {
  return (
    <div className="confirmation-container">
      <h2 className="confirmation-message">
        Your Request has been Accepted. <br />
        Thank you for choosing our hospital!
      </h2>
    </div>
  );
};

export default RequestConfirmation;
