import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

function BookingForm() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container">
      <h2>Book Appointment</h2>
      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" required onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" required onChange={handleChange} />
          <input type="date" name="date" required onChange={handleChange} />
          <input type="time" name="time" required onChange={handleChange} />
          <button type="submit">Confirm</button>
        </form>
      ) : (
        <p>Appointment booked successfully!</p>
      )}
    </div>
  );
}

export default BookingForm;
