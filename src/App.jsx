import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

function App() {
  const [departments, setDepartments] = useState([]);
  const [selectedDeptId, setSelectedDeptId] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loadingDepts, setLoadingDepts] = useState(true);
  const [loadingDocs, setLoadingDocs] = useState(false);

  // Load departments on first render
  useEffect(() => {
    const loadDepartments = async () => {
      const { data, error } = await supabase
        .from('departments')
        .select('*')
        .order('name');

      if (error) {
        console.error('Error loading departments:', error.message);
      } else {
        setDepartments(data || []);
      }
      setLoadingDepts(false);
    };

    loadDepartments();
  }, []);

  // When a department is selected, load its doctors
  const handleSelectDepartment = async (deptId) => {
    setSelectedDeptId(deptId);
    setLoadingDocs(true);
    setDoctors([]);

    const { data, error } = await supabase
      .from('doctors')
      .select('*')
      .eq('department_id', deptId)
      .order('name');

    if (error) {
      console.error('Error loading doctors:', error.message);
    } else {
      setDoctors(data || []);
    }
    setLoadingDocs(false);
  };

  return (
    <div style={{ padding: '16px', fontFamily: 'sans-serif' }}>
      <h1>Hospital Voice Bot Dashboard</h1>

      {/* Departments section */}
      <section style={{ marginBottom: '24px' }}>
        <h2>Departments</h2>
        {loadingDepts ? (
          <p>Loading departments...</p>
        ) : departments.length === 0 ? (
          <p>No departments found. Check Supabase data.</p>
        ) : (
          <ul>
            {departments.map((d) => (
              <li key={d.id}>
                <button
                  onClick={() => handleSelectDepartment(d.id)}
                  style={{
                    border: '1px solid #ccc',
                    padding: '6px 10px',
                    margin: '4px 0',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    background:
                      d.id === selectedDeptId ? '#e0f2ff' : 'white',
                  }}
                >
                  {d.name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Doctors section */}
      <section>
        <h2>Doctors</h2>
        {!selectedDeptId && <p>Select a department to view doctors.</p>}
        {selectedDeptId && loadingDocs && <p>Loading doctors...</p>}
        {selectedDeptId && !loadingDocs && doctors.length === 0 && (
          <p>No doctors found for this department.</p>
        )}
        {selectedDeptId && !loadingDocs && doctors.length > 0 && (
          <ul>
            {doctors.map((doc) => (
              <li key={doc.id}>
                <strong>{doc.name}</strong> – {doc.qualification}{' '}
                ({doc.years_experience || 0} yrs exp)
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;
