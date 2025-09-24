import { useState } from 'react';
import { AuthLogin } from './components/AuthLogin';
import { DashboardLayout } from './components/DashboardLayout';
import { PrincipalDashboard } from './components/dashboards/PrincipalDashboard';
import { StudentManagement } from './components/StudentManagement';
import { MarksEntry } from './components/MarksEntry';
import { StudentDashboard } from './components/StudentDashboard';
import { User } from './types';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState('dashboard');

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('dashboard');
  };

  const renderContent = () => {
    if (!user) return null;

    switch (currentView) {
      case 'dashboard':
        if (user.role === 'principal') {
          return <PrincipalDashboard />;
        } else if (user.role === 'student') {
          return <StudentDashboard user={user} />;
        }
        // Add other role dashboards here
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-4">Welcome, {user.name}!</h2>
            <p className="text-muted-foreground">
              {user.role.charAt(0).toUpperCase() + user.role.slice(1)} dashboard coming soon...
            </p>
          </div>
        );

      case 'students':
        return <StudentManagement />;

      case 'marks':
        if (user.role === 'staff') {
          return <MarksEntry />;
        } else if (user.role === 'student') {
          return <StudentDashboard user={user} />;
        }
        return <div>Marks view for {user.role}</div>;

      case 'profile':
        return (
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold mb-6">Profile</h2>
            <div className="bg-white rounded-lg shadow p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <p className="mt-1 text-sm text-gray-900">{user.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <p className="mt-1 text-sm text-gray-900">{user.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Role</label>
                <p className="mt-1 text-sm text-gray-900 capitalize">{user.role}</p>
              </div>
              {user.department && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Department</label>
                  <p className="mt-1 text-sm text-gray-900">{user.department}</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'departments':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6">Department Management</h2>
            <p className="text-muted-foreground">Department management features coming soon...</p>
          </div>
        );

      case 'analytics':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6">Analytics</h2>
            <p className="text-muted-foreground">Advanced analytics dashboard coming soon...</p>
          </div>
        );

      case 'reports':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6">Reports</h2>
            <p className="text-muted-foreground">Report generation features coming soon...</p>
          </div>
        );

      case 'settings':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6">Settings</h2>
            <p className="text-muted-foreground">System settings coming soon...</p>
          </div>
        );

      case 'attendance':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6">Attendance</h2>
            <p className="text-muted-foreground">Attendance management coming soon...</p>
          </div>
        );

      case 'achievements':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6">Achievements</h2>
            <p className="text-muted-foreground">Achievement management coming soon...</p>
          </div>
        );

      case 'staff':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6">Staff Management</h2>
            <p className="text-muted-foreground">Staff management features coming soon...</p>
          </div>
        );

      case 'child-profile':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6">Child Profile</h2>
            <p className="text-muted-foreground">Child profile view coming soon...</p>
          </div>
        );

      default:
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-4">Page Not Found</h2>
            <p className="text-muted-foreground">The requested page could not be found.</p>
          </div>
        );
    }
  };

  if (!user) {
    return <AuthLogin onLogin={handleLogin} />;
  }

  return (
    <DashboardLayout
      user={user}
      currentView={currentView}
      onViewChange={setCurrentView}
      onLogout={handleLogout}
    >
      {renderContent()}
    </DashboardLayout>
  );
}