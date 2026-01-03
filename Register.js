import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';
import axios from 'axios'

const RegistrationForm = () => {
  const [fullName,setName]=useState()
  const [email,setEmail]=useState()
  const [password,setPassword]=useState()
  const [phoneNumber,setphoneNumber]=useState()
  const [bloodGroup,setbloodGroup]=useState()
  const [userType, setUserType] = useState('donor');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phoneNumber: '',
    bloodGroup: ''
  });
  const navigate = useNavigate();


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can add your registration logic here, then navigate to the login page.
    axios.post('http://localhost:5000/api/users',{fullName,email,password,phoneNumber,bloodGroup})
    .then(result=>console.log(result))
    .catch(err=>console.log(err))
    navigate('/login');
  };

  return (
    <div className="registration-background">
      <div className="registration-form">
        <h2>Registration Form</h2>
        <div className="user-type-selection">
          {/* Optional: User type selection element can be added here if needed */}
        </div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            onChange={(e)=>setName(e.target.value)}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email address"
            onChange={(e)=>setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={(e)=>setPassword(e.target.value)}
            required
          />
          <input
            type="text"
            name="phoneNumber"
            placeholder="Phone Number"
            onChange={(e)=>setphoneNumber(e.target.value)}
            required
          />
          <select name="bloodGroup" onChange={(e)=>setbloodGroup(e.target.value)} required>
            <option value="">Select Blood Group</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
          </select>
          <button type="submit" className="register-button">
            Register
          </button>
        </form>
        <p>Already have an account? <a href="/login">Sign in here</a></p>
      </div>
    </div>
  );
};

export default RegistrationForm;
