import { 
  GraduationCap, 
  LayoutDashboard, 
  FileText, 
  Users, 
  BarChart3, 
  Monitor, 
  Settings, 
  LogOut 
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { UserRole } from "./LoginForm";

interface AppSidebarProps {
  userRole: UserRole;
  userName: string;
  currentView: string;
  onNavigate: (view: string) => void;
  onLogout: () => void;
}

export function AppSidebar({ userRole, userName, currentView, onNavigate, onLogout }: AppSidebarProps) {
  // Define menu items based on user role
  const getMenuItems = () => {
    const commonItems = [
      {
        title: "Dashboard",
        url: "dashboard",
        icon: LayoutDashboard,
      }
    ];

    switch (userRole) {
      case 'STUDENT':
        return [
          ...commonItems,
          {
            title: "My Exams",
            url: "exams",
            icon: FileText,
          }
        ];
      
      case 'TEACHER':
        return [
          ...commonItems,
          {
            title: "Manage Exams",
            url: "exams",
            icon: FileText,
          },
          {
            title: "Create Exam",
            url: "create-exam",
            icon: FileText,
          },
          {
            title: "View Results",
            url: "results",
            icon: BarChart3,
          },
          {
            title: "Students",
            url: "students",
            icon: Users,
          }
        ];
      
      case 'PROCTOR':
        return [
          ...commonItems,
          {
            title: "Live Monitor",
            url: "monitor",
            icon: Monitor,
          },
          {
            title: "Exam Sessions",
            url: "sessions",
            icon: FileText,
          }
        ];
      
      case 'SUPER_ADMIN':
        return [
          ...commonItems,
          {
            title: "Manage Users",
            url: "users",
            icon: Users,
          },
          {
            title: "Manage Exams",
            url: "exams",
            icon: FileText,
          },
          {
            title: "Create Exam",
            url: "create-exam",
            icon: FileText,
          },
          {
            title: "View Results",
            url: "results",
            icon: BarChart3,
          },
          {
            title: "Live Monitor",
            url: "monitor",
            icon: Monitor,
          },
          {
            title: "Settings",
            url: "settings",
            icon: Settings,
          }
        ];
      
      default:
        return commonItems;
    }
  };

  const menuItems = getMenuItems();

  const getRoleDisplayName = (role: UserRole) => {
    switch (role) {
      case 'SUPER_ADMIN':
        return 'Super Admin';
      case 'TEACHER':
        return 'Teacher';
      case 'PROCTOR':
        return 'Proctor';
      case 'STUDENT':
        return 'Student';
      default:
        return role;
    }
  };

  return (
    <Sidebar>
      <SidebarHeader className="border-b p-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <GraduationCap className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold">ExamPro</h2>
            <p className="text-xs text-muted-foreground">Exam Management</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    onClick={() => onNavigate(item.url)}
                    isActive={currentView === item.url}
                    data-testid={`sidebar-${item.url}`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <div className="space-y-4">
          <div className="text-sm">
            <div className="font-medium">{userName}</div>
            <div className="text-muted-foreground">{getRoleDisplayName(userRole)}</div>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onLogout} 
            className="w-full justify-start"
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}