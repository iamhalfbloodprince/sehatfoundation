import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, FileText, Activity, Plus, Download, Upload } from "lucide-react";

interface DashboardStats {
  totalUsers: number;
  totalExams: number;
  activeExams: number;
  totalSubmissions: number;
}

interface AdminDashboardProps {
  adminName: string;
  stats: DashboardStats;
  onCreateExam: () => void;
  onManageUsers: () => void;
  onViewMonitoring: () => void;
  onExportData: () => void;
}

const mockStats: DashboardStats = {
  totalUsers: 1250,
  totalExams: 45,
  activeExams: 3,
  totalSubmissions: 2890
};

const mockRecentActivity = [
  { id: 1, action: "New exam created", details: "Mathematics Final Exam", time: "2 hours ago", type: "exam" },
  { id: 2, action: "Students added", details: "25 students imported via CSV", time: "4 hours ago", type: "users" },
  { id: 3, action: "Exam completed", details: "Physics Quiz - 89% completion rate", time: "6 hours ago", type: "submission" },
  { id: 4, action: "Suspicious activity flagged", details: "Student ID: ST001 - Tab switching", time: "1 day ago", type: "alert" }
];

const mockExams = [
  { id: '1', title: 'Mathematics Final', status: 'ACTIVE', students: 45, submissions: 32 },
  { id: '2', title: 'Computer Science Midterm', status: 'COMPLETED', students: 38, submissions: 38 },
  { id: '3', title: 'Physics Quiz', status: 'DRAFT', students: 0, submissions: 0 }
];

export default function AdminDashboard({ 
  adminName, 
  stats = mockStats, 
  onCreateExam, 
  onManageUsers, 
  onViewMonitoring, 
  onExportData 
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return <Badge variant="default">Active</Badge>;
      case 'COMPLETED':
        return <Badge variant="outline" className="text-chart-2">Completed</Badge>;
      case 'DRAFT':
        return <Badge variant="secondary">Draft</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'exam':
        return <FileText className="h-4 w-4 text-primary" />;
      case 'users':
        return <Users className="h-4 w-4 text-chart-2" />;
      case 'submission':
        return <Activity className="h-4 w-4 text-chart-3" />;
      case 'alert':
        return <Activity className="h-4 w-4 text-destructive" />;
      default:
        return <Activity className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, {adminName}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={onExportData} data-testid="button-export">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
              <Button onClick={onCreateExam} data-testid="button-create-exam">
                <Plus className="h-4 w-4 mr-2" />
                Create Exam
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="exams">Exams</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">+12% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Exams</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalExams}</div>
                  <p className="text-xs text-muted-foreground">+3 this week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Exams</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-chart-2">{stats.activeExams}</div>
                  <p className="text-xs text-muted-foreground">Currently running</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Submissions</CardTitle>
                  <Upload className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalSubmissions.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">All time</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest system events and changes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRecentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3">
                      {getActivityIcon(activity.type)}
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.details}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="exams" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Exam Management</h2>
              <Button onClick={onCreateExam}>
                <Plus className="h-4 w-4 mr-2" />
                Create New Exam
              </Button>
            </div>

            <div className="grid gap-4">
              {mockExams.map((exam) => (
                <Card key={exam.id} className="hover-elevate" data-testid={`card-exam-${exam.id}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{exam.title}</CardTitle>
                        <CardDescription>
                          {exam.students} students assigned • {exam.submissions} submissions
                        </CardDescription>
                      </div>
                      {getStatusBadge(exam.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm">View Results</Button>
                      {exam.status === 'ACTIVE' && (
                        <Button variant="outline" size="sm" onClick={onViewMonitoring}>
                          Monitor
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">User Management</h2>
              <Button onClick={onManageUsers}>
                <Users className="h-4 w-4 mr-2" />
                Manage Users
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Bulk Import</CardTitle>
                  <CardDescription>Upload CSV to add multiple students at once</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload CSV File
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common user management tasks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    Add Individual Student
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Create Teacher Account
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Reset Passwords
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Live Monitoring</h2>
              <Button onClick={onViewMonitoring}>
                <Activity className="h-4 w-4 mr-2" />
                Full Monitor View
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Active Sessions</CardTitle>
                <CardDescription>Students currently taking exams</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  {stats.activeExams > 0 
                    ? `${stats.activeExams} active exam sessions`
                    : "No active exam sessions"
                  }
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}