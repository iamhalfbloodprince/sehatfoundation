import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import NotFound from "@/pages/not-found";

// Import components
import LoginForm, { UserRole } from "@/components/LoginForm";
import { AppSidebar } from "@/components/AppSidebar";
import ThemeToggle from "@/components/ThemeToggle";
import StudentDashboard from "@/components/StudentDashboard";
import ExamInterface from "@/components/ExamInterface";
import AdminDashboard from "@/components/AdminDashboard";
import ProctorDashboard from "@/components/ProctorDashboard";
import ExamCreation from "@/components/ExamCreation";
import ResultsView from "@/components/ResultsView";

// Types for user session
interface UserSession {
  username: string;
  role: UserRole;
  isAuthenticated: boolean;
}

// Main application views
interface AppState {
  user: UserSession | null;
  currentView: string;
  currentExam?: string;
}

function Router({ appState, setAppState }: { 
  appState: AppState; 
  setAppState: (state: AppState) => void;
}) {
  const handleLogin = (credentials: { username: string; password: string; role: UserRole }) => {
    // TODO: remove mock functionality - Replace with real authentication
    console.log('Authenticating user:', credentials);
    
    setAppState({
      ...appState,
      user: {
        username: credentials.username,
        role: credentials.role,
        isAuthenticated: true
      },
      currentView: 'dashboard'
    });
  };

  const handleLogout = () => {
    console.log('User logged out');
    setAppState({
      user: null,
      currentView: 'login'
    });
  };

  const handleNavigate = (view: string) => {
    setAppState({
      ...appState,
      currentView: view
    });
  };

  // If not authenticated, show login
  if (!appState.user?.isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  const { user } = appState;

  // Render current view based on user role and navigation
  const renderCurrentView = () => {
    const commonProps = {
      onNavigate: handleNavigate,
      userName: user.username
    };

    switch (appState.currentView) {
      case 'dashboard':
        if (user.role === 'STUDENT') {
          return (
            <StudentDashboard
              studentName={user.username}
              exams={[]} // Will use mock data
              onStartExam={(examId) => {
                setAppState({
                  ...appState,
                  currentView: 'exam-interface',
                  currentExam: examId
                });
              }}
              onViewResults={(examId) => {
                setAppState({
                  ...appState,
                  currentView: 'results',
                  currentExam: examId
                });
              }}
            />
          );
        } else {
          return (
            <AdminDashboard
              adminName={user.username}
              stats={{
                totalUsers: 1250,
                totalExams: 45,
                activeExams: 3,
                totalSubmissions: 2890
              }}
              onCreateExam={() => handleNavigate('create-exam')}
              onManageUsers={() => handleNavigate('users')}
              onViewMonitoring={() => handleNavigate('monitor')}
              onExportData={() => {
                console.log('Export data requested');
                alert('Exporting system data...');
              }}
            />
          );
        }

      case 'exam-interface':
        return (
          <ExamInterface
            examTitle="Mathematics Final Exam"
            duration={120}
            questions={[]}
            onSubmitExam={(answers) => {
              console.log('Exam submitted:', answers);
              alert('Exam submitted successfully!');
              handleNavigate('dashboard');
            }}
            onAutoSave={(answers) => {
              console.log('Auto-saving:', answers);
            }}
          />
        );

      case 'create-exam':
        return (
          <ExamCreation
            onSave={(config) => {
              console.log('Exam created:', config);
              alert(`Exam "${config.title}" created successfully!`);
              handleNavigate('dashboard');
            }}
            onCancel={() => handleNavigate('dashboard')}
          />
        );

      case 'monitor':
        return (
          <ProctorDashboard
            proctorName={user.username}
            onFlagStudent={(studentId, reason) => {
              console.log(`Flagged student ${studentId}:`, reason);
              alert(`Student ${studentId} flagged: ${reason}`);
            }}
            onViewStudent={(studentId) => {
              console.log('Viewing student:', studentId);
              alert(`Opening detailed view for ${studentId}`);
            }}
          />
        );

      case 'results':
        return (
          <ResultsView
            examTitle="Mathematics Final Exam"
            results={[]}
            stats={{
              totalStudents: 45,
              completed: 38,
              inProgress: 4,
              notStarted: 3,
              averageScore: 78.5,
              highestScore: 95,
              lowestScore: 42,
              averageTime: 105
            }}
            onExport={(format) => {
              console.log(`Exporting as ${format}`);
              alert(`Exporting results as ${format.toUpperCase()}...`);
            }}
          />
        );

      default:
        return (
          <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-semibold mb-2">Coming Soon</h2>
              <p className="text-muted-foreground mb-4">
                The {appState.currentView} feature is under development
              </p>
              <button 
                onClick={() => handleNavigate('dashboard')}
                className="text-primary hover:underline"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        );
    }
  };

  // Custom sidebar width for the exam management system
  const style = {
    "--sidebar-width": "16rem",       // 256px - compact but readable
    "--sidebar-width-icon": "4rem",   // default icon width
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar
          userRole={user.role}
          userName={user.username}
          currentView={appState.currentView}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Header for pages that need it */}
          {!['exam-interface'].includes(appState.currentView) && (
            <header className="flex items-center justify-between p-4 border-b bg-background">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <ThemeToggle />
            </header>
          )}
          <main className="flex-1 overflow-auto">
            {renderCurrentView()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function App() {
  const [appState, setAppState] = useState<AppState>({
    user: null,
    currentView: 'login'
  });

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router appState={appState} setAppState={setAppState} />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
