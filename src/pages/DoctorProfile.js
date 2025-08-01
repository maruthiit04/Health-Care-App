import React from 'react';
import { useParams, Link } from 'react-router-dom';
import doctors from '../data/doctors.json';

function DoctorProfile() {
  const { id } = useParams();
  const doctor = doctors.find((doc) => doc.id === parseInt(id));

  if (!doctor) return <p>Doctor not found</p>;

  return (
    <div className="container">
      <h2>{doctor.name}</h2>
      <img src={doctor.image} alt={doctor.name} width="150" />
      <p>Specialization: {doctor.specialization}</p>
      <p>Status: {doctor.available ? 'Available' : 'Not Available'}</p>
      {doctor.available && (
        <Link to={`/book/${doctor.id}`}>
          <button>Book Appointment</button>
        </Link>
      )}
    </div>
  );
}

export default DoctorProfile;
