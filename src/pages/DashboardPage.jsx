// src/pages/DashboardPage.jsx
import DoctorsSection from '../../transcripts/dashboard/DoctorsSection';
import AppointmentsSection from '../../transcripts/dashboard/AppointmentsSection';

function DashboardPage() {
  return (
    <div className="page">
      <h1>Hospital Dashboard</h1>
      <DoctorsSection />
      <AppointmentsSection />
    </div>
  );
}

export default DashboardPage;
