// src/components/dashboard/DoctorsSection.jsx
import { useEffect, useState } from 'react';
import { fetchDepartments, fetchDoctorsByDepartment } from '../../src/services/apiAppointments';
import DoctorCard from './DoctorCard';

function DoctorsSection() {
  const [departments, setDepartments] = useState([]);
  const [selectedDeptId, setSelectedDeptId] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loadingDepts, setLoadingDepts] = useState(true);
  const [loadingDocs, setLoadingDocs] = useState(false);

  // Load departments on first render
  useEffect(() => {
    const load = async () => {
      const { data, error } = await fetchDepartments();
      if (error) {
        console.error('Error loading departments:', error.message);
      } else {
        setDepartments(data || []);
      }
      setLoadingDepts(false);
    };
    load();
  }, []);

  // When a department is selected, load doctors
  const handleSelectDept = async (deptId) => {
    setSelectedDeptId(deptId);
    setLoadingDocs(true);
    setDoctors([]);

    const { data, error } = await fetchDoctorsByDepartment(deptId);
    if (error) {
      console.error('Error loading doctors:', error.message);
    } else {
      setDoctors(data || []);
    }
    setLoadingDocs(false);
  };

  return (
    <section className="section">
      <h2>Doctors & Departments</h2>

      {/* Departments list */}
      {loadingDepts ? (
        <p>Loading departments...</p>
      ) : departments.length === 0 ? (
        <p>No departments found.</p>
      ) : (
        <div className="chips-row">
          {departments.map((dept) => (
            <button
              key={dept.id}
              className={
                dept.id === selectedDeptId ? 'chip chip-active' : 'chip'
              }
              onClick={() => handleSelectDept(dept.id)}
            >
              {dept.name}
            </button>
          ))}
        </div>
      )}

      {/* Doctors list */}
      {!selectedDeptId && !loadingDepts && (
        <p style={{ marginTop: '12px' }}>Select a department to view doctors.</p>
      )}

      {selectedDeptId && loadingDocs && <p>Loading doctors...</p>}

      {selectedDeptId && !loadingDocs && doctors.length === 0 && (
        <p>No doctors in this department.</p>
      )}

      {selectedDeptId && !loadingDocs && doctors.length > 0 && (
        <div className="cards-grid">
          {doctors.map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </div>
      )}
    </section>
  );
}

export default DoctorsSection;
