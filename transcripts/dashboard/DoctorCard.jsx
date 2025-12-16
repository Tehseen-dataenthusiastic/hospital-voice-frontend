// src/components/dashboard/DoctorCard.jsx
function DoctorCard({ doctor }) {
  return (
    <div className="card">
      <h3>{doctor.name}</h3>
      <p>{doctor.qualification}</p>
      <p>
        Experience: {doctor.years_experience || 0} years
      </p>
      <p>Phone: {doctor.phone || 'N/A'}</p>
      <p>Status: {doctor.is_active ? 'Available' : 'Not available'}</p>
    </div>
  );
}

export default DoctorCard;
