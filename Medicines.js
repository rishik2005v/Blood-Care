import React from 'react';
import { useParams } from 'react-router-dom';
import './Medicines.css';

const Medicines = () => {
  const { hospitalId } = useParams();

  // Sample hospital medicines (example structure)
  const hospitalMedicines = {
    "apollo-hospitals": ["Anti-A Serum", "RhIg", "Hematinics"],
    "yashoda-hospitals": ["Anti-B Serum", "RhIg", "Iron Supplements"],
    "care-hospitals": ["Plasma Expander", "Multivitamin IV", "RhIg"],
    "continental-hospitals": ["O-Neg Universal Pack", "Erythropoietin", "Folic Acid"],
    "kims-hospitals": ["RhIg", "Iron Tablets", "Vitamin B12 Injections"],
    "rainbow-hospitals": ["Plasma Expander", "RhIg", "Folic Acid"],
    "sunshine-hospitals": ["Erythropoietin", "Iron Tablets", "Vitamin B12 Injections"],
    "aig-hospitals": ["Anti-A Serum", "Hematinics", "Vitamin D3"],
    "global-hospitals": ["Anti-B Serum", "Plasma Expander", "Iron Supplements"],
    "medicover-hospitals": ["Anti-A Serum", "RhIg", "Iron Tablets"]
  };

  const medicines = hospitalMedicines[hospitalId] || [];

  return (
    <div className="medicines-page">
      <h2>Medicines at {hospitalId.replace(/-/g, ' ').toUpperCase()}</h2>
      <ul className="medicine-list">
        {medicines.map((medicine, index) => (
          <li key={index} className="medicine-item">{medicine}</li>
        ))}
      </ul>
    </div>
  );
};

export default Medicines;
