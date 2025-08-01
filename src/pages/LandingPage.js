import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import doctors from '../data/doctors.json';

function LandingPage() {
  const [search, setSearch] = useState('');

  const filteredDoctors = doctors.filter(doc =>
    doc.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Find Your Doctor</h1>
      <input
        type="text"
        placeholder="Search doctors..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div>
        {filteredDoctors.map((doc) => (
          <div key={doc.id}>
            <img src={doc.image} alt={doc.name} width="100" />
            <h3>{doc.name}</h3>
            <p>{doc.specialization}</p>
            <p>Status: {doc.available ? 'Available' : 'Not Available'}</p>
            <Link to={`/doctor/${doc.id}`}>View Profile</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LandingPage;
