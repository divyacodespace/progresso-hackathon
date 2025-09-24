import { ReactNode, useState } from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from './ui/dropdown-menu';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarProvider,
  SidebarTrigger
} from './ui/sidebar';
import { 
  GraduationCap, 
  Users, 
  BarChart3, 
  FileText, 
  Settings, 
  LogOut,
  Home,
  BookOpen,
  Trophy,
  UserCheck,
  Calendar,
  Building
} from 'lucide-react';
import { User, UserRole } from '../types';

interface DashboardLayoutProps {
  children: ReactNode;
  user: User;
  currentView: string;
  onViewChange: (view: string) => void;
  onLogout: () => void;
}

const getNavItems = (role: UserRole) => {
  const baseItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home }
  ];

  switch (role) {
    case 'principal':
      return [
        ...baseItems,
        { id: 'students', label: 'Student Management', icon: Users },
        { id: 'departments', label: 'Departments', icon: Building },
        { id: 'analytics', label: 'Analytics', icon: BarChart3 },
        { id: 'reports', label: 'Reports', icon: FileText },
        { id: 'settings', label: 'System Settings', icon: Settings }
      ];
    case 'hod':
      return [
        ...baseItems,
        { id: 'students', label: 'Department Students', icon: Users },
        { id: 'staff', label: 'Staff Management', icon: UserCheck },
        { id: 'analytics', label: 'Department Analytics', icon: BarChart3 },
        { id: 'reports', label: 'Department Reports', icon: FileText }
      ];
    case 'staff':
      return [
        ...baseItems,
        { id: 'students', label: 'My Students', icon: Users },
        { id: 'marks', label: 'Marks Entry', icon: BookOpen },
        { id: 'attendance', label: 'Attendance', icon: Calendar },
        { id: 'reports', label: 'Class Reports', icon: FileText }
      ];
    case 'student':
      return [
        ...baseItems,
        { id: 'profile', label: 'My Profile', icon: Users },
        { id: 'marks', label: 'My Marks', icon: BookOpen },
        { id: 'attendance', label: 'My Attendance', icon: Calendar },
        { id: 'achievements', label: 'Achievements', icon: Trophy }
      ];
    case 'parent':
      return [
        ...baseItems,
        { id: 'child-profile', label: 'Child Profile', icon: Users },
        { id: 'marks', label: 'Academic Progress', icon: BookOpen },
        { id: 'attendance', label: 'Attendance', icon: Calendar },
        { id: 'achievements', label: 'Achievements', icon: Trophy }
      ];
    default:
      return baseItems;
  }
};

export function DashboardLayout({ children, user, currentView, onViewChange, onLogout }: DashboardLayoutProps) {
  const navItems = getNavItems(user.role);

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <Sidebar className="border-r">
          <SidebarHeader className="border-b p-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Institute Portal</h2>
                <p className="text-xs text-muted-foreground capitalize">{user.role} Dashboard</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-4">
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => onViewChange(item.id)}
                    isActive={currentView === item.id}
                    className="w-full justify-start"
                  >
                    <item.icon className="w-4 h-4 mr-3" />
                    {item.label}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>

        <div className="flex-1 flex flex-col">
          <header className="border-b bg-white px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <SidebarTrigger />
                <div>
                  <h1 className="text-xl font-semibold capitalize">
                    {currentView.replace('-', ' ')}
                  </h1>
                  {user.department && (
                    <p className="text-sm text-muted-foreground">
                      {user.department} Department
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src="" alt={user.name} />
                        <AvatarFallback>
                          {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onViewChange('profile')}>
                      <Users className="mr-2 h-4 w-4" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onViewChange('settings')}>
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={onLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-auto bg-gray-50/40 p-6">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}