import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Hospitals.css';

const Hospitals = () => {
  const { bloodGroup } = useParams();
  const [selectedHospital, setSelectedHospital] = useState(null);
  const navigate = useNavigate();

  const hospitals = [
    { name: "Apollo Hospitals, Jubilee Hills", id: "apollo-hospitals" },
    { name: "Yashoda Hospitals, Secunderabad", id: "yashoda-hospitals" },
    { name: "Care Hospitals, Banjara Hills", id: "care-hospitals" },
    { name: "Continental Hospitals, Gachibowli", id: "continental-hospitals" },
    { name: "KIMS Hospitals, Begumpet", id: "kims-hospitals" },
    { name: "Rainbow Children's Hospital, Banjara Hills", id: "rainbow-hospitals" },
    { name: "Sunshine Hospitals, Paradise Circle", id: "sunshine-hospitals" },
    { name: "AIG Hospitals, Gachibowli", id: "aig-hospitals" },
    { name: "Global Hospitals, Lakdi Ka Pul", id: "global-hospitals" },
    { name: "Medicover Hospitals, Hi-Tech City", id: "medicover-hospitals" }
  ];

  // Sample blood group-related medicines
  const bloodGroupMedicines = {
    A: ["Anti-A Serum", "RhIg", "Hematinics"],
    B: ["Anti-B Serum", "RhIg", "Iron Supplements"],
    AB: ["Plasma Expander", "Multivitamin IV", "RhIg"],
    O: ["O-Neg Universal Pack", "Erythropoietin", "Folic Acid"],
    default: ["RhIg", "Iron Tablets", "Vitamin B12 Injections"]
  };

  const getMedicines = () => {
    if (!bloodGroup) return bloodGroupMedicines.default;
    const group = bloodGroup.toUpperCase();
    return bloodGroupMedicines[group] || bloodGroupMedicines.default;
  };

  const handleHospitalSelect = (hospitalId) => {
    navigate(`/medicines/${hospitalId}`);
  };

  return (
    <div className="hospitals-page">
      <h2>Nearby Hospitals</h2>
      {bloodGroup ? (
        <p>Searching for: <strong>{bloodGroup}</strong></p>
      ) : (
        <p>Donation Centers Nearby</p>
      )}

      <ul className="hospital-list">
        {hospitals.map((hospital, index) => (
          <li
            key={index}
            className={`hospital-item ${selectedHospital === hospital.name ? 'active' : ''}`}
            onClick={() => setSelectedHospital(hospital.name)}
          >
            {hospital.name}
            <button
              onClick={() => handleHospitalSelect(hospital.id)}
              className="navigate-button"
            >
              View Medicines
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Hospitals;
