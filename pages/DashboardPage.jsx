import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// --- MOCK DATA (temporary, until connected to backend) ---
const mockDocuments = {
  resumes: [
    { id: 'r1', title: 'Senior Software Engineer Resume', date: '2025-10-15', status: 'Draft' },
    { id: 'r2', title: 'Data Analyst Resume (TCS)', date: '2025-09-28', status: 'Final' },
    { id: 'r3', title: 'Project Manager (Google)', date: '2025-09-01', status: 'Final' },
  ],
  coverLetters: [
    { id: 'c1', title: 'Cover Letter for Google (Hemalatha)', date: '2025-10-18', status: 'Sent' },
    { id: 'c2', title: 'Trainee Role at TCS', date: '2025-10-20', status: 'Draft' },
  ],
};

// Reusable Document Card Component
const DocumentCard = ({ doc, type, onClick }) => (
  <div 
    className="dashboard-doc-card"
    onClick={() => onClick(doc.id, type)}
  >
    <div className="doc-icon">
      {type === 'resume' ? '📄' : '✉️'}
    </div>
    <div className="doc-info">
      <h3 className="doc-title">{doc.title}</h3>
      <p className="doc-meta">Created: {doc.date}</p>
    </div>
    <span className={`doc-status status-${doc.status.toLowerCase()}`}>
      {doc.status}
    </span>
  </div>
);

const DashboardPage = () => {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState({ resumes: [], coverLetters: [] });
  const [userName, setUserName] = useState('');

  useEffect(() => {
    // 🟣 Load username from localStorage
    const storedName = localStorage.getItem("userName");
    if (storedName) {
      setUserName(storedName);
    }

    // Simulate fetching data
    setTimeout(() => {
      setDocuments(mockDocuments);
    }, 500);
  }, []);

  const handleNewDocument = (type) => {
    if (type === 'resume') {
      navigate('/customize'); 
    } else {
      navigate('/coverletter'); 
    }
  };

  const handleDocClick = (id, type) => {
    alert(`Opening ${type} document: ${id}`);
  };

  const handleLogout = () => {
    localStorage.removeItem("userName"); // 🧹 clear saved name
    alert('Logged out successfully!');
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 className="dashboard-title">
          Welcome Back, <span className="user-name-highlight">{userName || "User"}</span> 👋
        </h1>
        <div className="dashboard-actions">
          <button onClick={handleLogout} className="dashboard-btn-logout">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" 
                 viewBox="0 0 24 24" fill="none" stroke="currentColor" 
                 strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                 className="lucide lucide-log-out mr-1">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" x2="9" y1="12" y2="12"/>
            </svg>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main-content">
        <section className="dashboard-section">
          <h2>My Resumes ({documents.resumes.length})</h2>
          <div className="dashboard-list">
            <div className="dashboard-new-card" onClick={() => handleNewDocument('resume')}>
              <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" 
                   viewBox="0 0 24 24" fill="none" stroke="currentColor" 
                   strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
                   className="lucide lucide-plus-circle">
                <circle cx="12" cy="12" r="10"/>
                <path d="M8 12h8"/>
                <path d="M12 8v8"/>
              </svg>
              <span>Create New Resume</span>
            </div>
            {documents.resumes.map(doc => (
              <DocumentCard 
                key={doc.id} 
                doc={doc} 
                type="resume" 
                onClick={handleDocClick} 
              />
            ))}
          </div>
        </section>

        <section className="dashboard-section">
          <h2>My Cover Letters ({documents.coverLetters.length})</h2>
          <div className="dashboard-list">
            <div className="dashboard-new-card" onClick={() => handleNewDocument('coverletter')}>
              <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" 
                   viewBox="0 0 24 24" fill="none" stroke="currentColor" 
                   strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
                   className="lucide lucide-plus-circle">
                <circle cx="12" cy="12" r="10"/>
                <path d="M8 12h8"/>
                <path d="M12 8v8"/>
              </svg>
              <span>Create New Cover Letter</span>
            </div>
            {documents.coverLetters.map(doc => (
              <DocumentCard 
                key={doc.id} 
                doc={doc} 
                type="coverletter" 
                onClick={handleDocClick} 
              />
            ))}
          </div>
        </section>
      </main>

      <style jsx>{`
        .dashboard-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: linear-gradient(135deg, #1f112c, #3e1f57);
          color: #e5e7eb;
          padding: 2rem;
          font-family: 'Inter', sans-serif;
        }
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto 2.5rem auto;
          width: 100%;
          padding-bottom: 1rem;
          border-bottom: 1px solid #4a1e5c;
        }
        .dashboard-title {
          font-size: clamp(1.5rem, 5vw, 2.5rem);
          font-weight: 800;
          color: #fff;
        }
        .user-name-highlight {
          color: #ec4899;
        }
        .dashboard-btn-logout {
          padding: 0.5rem 1rem;
          border-radius: 9999px;
          background-color: #ec4899;
          color: white;
          border: none;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: background-color 0.3s, transform 0.2s;
        }
        .dashboard-btn-logout:hover {
          background-color: #d12e75;
          transform: translateY(-2px);
        }
        .dashboard-main-content {
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }
        .dashboard-section {
          margin-bottom: 3rem;
        }
        .dashboard-section h2 {
          font-size: 1.75rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 1.5rem;
          border-left: 4px solid #3b82f6;
          padding-left: 0.75rem;
        }
        .dashboard-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        .dashboard-doc-card, .dashboard-new-card {
          padding: 1.5rem;
          border-radius: 0.75rem;
          background-color: #2c1a40;
          box-shadow: 0 10px 15px rgba(0, 0, 0, 0.3);
          cursor: pointer;
          border: 1px solid #4a1e5c;
          transition: transform 0.2s, box-shadow 0.2s, background-color 0.2s;
          display: flex;
          align-items: center;
        }
        .dashboard-doc-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 20px rgba(0, 0, 0, 0.5);
          background-color: #3e1f57;
        }
        .doc-icon {
          font-size: 2rem;
          margin-right: 1rem;
        }
        .doc-info {
          flex-grow: 1;
        }
        .doc-title {
          font-size: 1.125rem;
          font-weight: 600;
          margin: 0 0 0.25rem 0;
          color: #f3f4f6;
        }
        .doc-meta {
          font-size: 0.875rem;
          color: #9ca3af;
        }
        .doc-status {
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: bold;
        }
        .status-draft {
          background-color: #4f46e5;
          color: #eef2ff;
        }
        .status-final {
          background-color: #10b981;
          color: #064e3b;
        }
        .status-sent {
          background-color: #3b82f6;
          color: #eff6ff;
        }
        .dashboard-new-card {
          flex-direction: column;
          justify-content: center;
          text-align: center;
          background-color: #1f112c;
          border: 2px dashed #a78bfa;
          color: #a78bfa;
          font-weight: 600;
          min-height: 120px;
          gap: 0.5rem;
        }
        .dashboard-new-card:hover {
          background-color: #2c1a40;
          border-color: #c4b5fd;
        }
      `}</style>
    </div>
  );
};

export default DashboardPage;
