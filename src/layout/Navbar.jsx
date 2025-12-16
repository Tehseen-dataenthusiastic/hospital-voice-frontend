// src/layout/Navbar.jsx
function Navbar({ currentPage, onNavigate }) {
  return (
    <nav className="navbar">
      <button
        className={currentPage === 'voice' ? 'active' : ''}
        onClick={() => onNavigate('voice')}
      >
        Voice Assistant
      </button>
      <button
        className={currentPage === 'dashboard' ? 'active' : ''}
        onClick={() => onNavigate('dashboard')}
      >
        Doctor Dashboard
      </button>
    </nav>
  );
}

export default Navbar;
