import { useState } from 'react';
import Navbar from './Navbar';
import VoiceChatPage from '../pages/VoiceChatPage';
import DashboardPage from '../pages/DashboardPage';

function Layout() {
  const [currentPage, setCurrentPage] = useState('voice');

  return (
    <div className="app-shell">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>
        {currentPage === 'voice' && <VoiceChatPage />}
        {currentPage === 'dashboard' && <DashboardPage />}
      </main>
    </div>
  );
}

export default Layout;
