
import React, { useState, useEffect } from 'react';
import { User, UserRole, AppState } from './types';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import TeacherDashboard from './components/dashboard/TeacherDashboard';
import StudentDashboard from './components/dashboard/StudentDashboard';
import AdminDashboard from './components/dashboard/AdminDashboard';
import ParentDashboard from './components/dashboard/ParentDashboard';
import Navigation from './components/shared/Navigation';
import { initialUsers, initialCourses, initialAttendance, initialSettings, initialInvites } from './mockData';

const App: React.FC = () => {
  const [view, setView] = useState<'login' | 'register' | 'dashboard'>('login');
  const [appState, setAppState] = useState<AppState>(() => {
    const saved = localStorage.getItem('edutrack_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (!parsed.settings) parsed.settings = initialSettings;
      if (!parsed.staffInvites) parsed.staffInvites = initialInvites;
      return parsed;
    }
    return {
      currentUser: null,
      users: initialUsers,
      courses: initialCourses,
      attendance: initialAttendance,
      settings: initialSettings,
      staffInvites: initialInvites
    };
  });

  useEffect(() => {
    localStorage.setItem('edutrack_state', JSON.stringify(appState));
  }, [appState]);

  const handleLogin = (user: User) => {
    setAppState(prev => ({ ...prev, currentUser: user }));
    setView('dashboard');
  };

  const handleLogout = () => {
    setAppState(prev => ({ ...prev, currentUser: null }));
    setView('login');
  };

  const updateState = (updater: (prev: AppState) => AppState) => {
    setAppState(updater);
  };

  if (view === 'login') return <Login onLogin={handleLogin} onGoToRegister={() => setView('register')} users={appState.users} />;
  
  if (view === 'register') return (
    <Register 
      users={appState.users}
      staffInvites={appState.staffInvites}
      onBack={() => setView('login')} 
      onRegister={(user, inviteCodeUsed) => { 
        setAppState(prev => {
          const updatedUsers = [...prev.users, user];
          let updatedInvites = [...prev.staffInvites];
          
          if (inviteCodeUsed) {
            updatedInvites = updatedInvites.map(inv => 
              inv.code === inviteCodeUsed ? { ...inv, isUsed: true } : inv
            );
          }
          
          return { ...prev, users: updatedUsers, staffInvites: updatedInvites };
        }); 
        setView('login'); 
      }} 
    />
  );

  const renderDashboard = () => {
    switch (appState.currentUser?.role) {
      case UserRole.ADMIN:
        return <AdminDashboard state={appState} updateState={updateState} />;
      case UserRole.TEACHER:
        return <TeacherDashboard state={appState} updateState={updateState} />;
      case UserRole.STUDENT:
        return <StudentDashboard state={appState} />;
      case UserRole.PARENT:
        return <ParentDashboard state={appState} />;
      default:
        return <div className="p-8 text-center">Unauthorized Access</div>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation currentUser={appState.currentUser} onLogout={handleLogout} />
      <main className="flex-grow p-4 md:p-8 max-w-7xl mx-auto w-full">
        {renderDashboard()}
      </main>
      <footer className="bg-white border-t p-4 text-center text-slate-500 text-sm">
        &copy; {new Date().getFullYear()} {appState.settings.institutionName}. BSCS Attendance System.
      </footer>
    </div>
  );
};

export default App;