import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { AlertTriangle, Eye, Flag, Search, Clock, User, Activity } from "lucide-react";

interface Student {
  id: string;
  name: string;
  examTitle: string;
  status: 'ACTIVE' | 'SUSPICIOUS' | 'IDLE';
  lastActivity: string;
  timeRemaining: number; // minutes
  flags: string[];
  tabSwitches: number;
  score?: number;
}

interface ProctorDashboardProps {
  proctorName: string;
  onFlagStudent: (studentId: string, reason: string) => void;
  onViewStudent: (studentId: string) => void;
}

const mockStudents: Student[] = [
  {
    id: 'ST001',
    name: 'Alice Johnson',
    examTitle: 'Mathematics Final',
    status: 'ACTIVE',
    lastActivity: '2 seconds ago',
    timeRemaining: 45,
    flags: [],
    tabSwitches: 0
  },
  {
    id: 'ST002',
    name: 'Bob Smith',
    examTitle: 'Mathematics Final',
    status: 'SUSPICIOUS',
    lastActivity: '30 seconds ago',
    timeRemaining: 48,
    flags: ['Tab switching detected', 'Long inactivity period'],
    tabSwitches: 5
  },
  {
    id: 'ST003',
    name: 'Carol Davis',
    examTitle: 'Computer Science Midterm',
    status: 'IDLE',
    lastActivity: '5 minutes ago',
    timeRemaining: 25,
    flags: ['Inactive for >3 minutes'],
    tabSwitches: 1
  },
  {
    id: 'ST004',
    name: 'David Wilson',
    examTitle: 'Mathematics Final',
    status: 'ACTIVE',
    lastActivity: '5 seconds ago',
    timeRemaining: 52,
    flags: [],
    tabSwitches: 0
  }
];

export default function ProctorDashboard({ 
  proctorName, 
  onFlagStudent, 
  onViewStudent 
}: ProctorDashboardProps) {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<'ALL' | 'ACTIVE' | 'SUSPICIOUS' | 'IDLE'>('ALL');

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStudents(prev => prev.map(student => ({
        ...student,
        timeRemaining: Math.max(0, student.timeRemaining - 1),
        lastActivity: student.status === 'ACTIVE' ? 
          `${Math.floor(Math.random() * 30)} seconds ago` : 
          student.lastActivity
      })));
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const getStatusBadge = (status: Student['status']) => {
    switch (status) {
      case 'ACTIVE':
        return <Badge variant="default" className="bg-chart-2 text-white">Active</Badge>;
      case 'SUSPICIOUS':
        return <Badge variant="destructive">Flagged</Badge>;
      case 'IDLE':
        return <Badge variant="secondary">Idle</Badge>;
    }
  };

  const getStatusColor = (status: Student['status']) => {
    switch (status) {
      case 'ACTIVE':
        return 'border-l-chart-2';
      case 'SUSPICIOUS':
        return 'border-l-destructive';
      case 'IDLE':
        return 'border-l-muted-foreground';
    }
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          student.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'ALL' || student.status === filter;
    return matchesSearch && matchesFilter;
  });

  const handleFlagStudent = (studentId: string) => {
    const reason = prompt("Enter flagging reason:");
    if (reason) {
      console.log(`Flagging student ${studentId}: ${reason}`);
      onFlagStudent(studentId, reason);
      
      // Update local state
      setStudents(prev => prev.map(student => 
        student.id === studentId 
          ? { ...student, status: 'SUSPICIOUS' as const, flags: [...student.flags, reason] }
          : student
      ));
    }
  };

  const suspiciousCount = students.filter(s => s.status === 'SUSPICIOUS').length;
  const activeCount = students.filter(s => s.status === 'ACTIVE').length;

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold">Proctor Dashboard</h1>
              <p className="text-muted-foreground">Live exam monitoring • {proctorName}</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="gap-2">
                <Activity className="h-4 w-4 text-chart-2" />
                {activeCount} Active
              </Badge>
              {suspiciousCount > 0 && (
                <Badge variant="destructive" className="gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  {suspiciousCount} Flagged
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Controls */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
              data-testid="input-search-students"
            />
          </div>
          
          <div className="flex gap-2">
            {['ALL', 'ACTIVE', 'SUSPICIOUS', 'IDLE'].map((status) => (
              <Button
                key={status}
                variant={filter === status ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(status as any)}
                data-testid={`button-filter-${status.toLowerCase()}`}
              >
                {status === 'ALL' ? 'All' : status.charAt(0) + status.slice(1).toLowerCase()}
              </Button>
            ))}
          </div>
        </div>

        {/* Students List */}
        <div className="grid gap-4">
          {filteredStudents.map((student) => (
            <Card 
              key={student.id} 
              className={`border-l-4 ${getStatusColor(student.status)} hover-elevate`}
              data-testid={`card-student-${student.id}`}
            >
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{student.name}</h3>
                        <Badge variant="outline" className="text-xs">{student.id}</Badge>
                        {getStatusBadge(student.status)}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {student.examTitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-sm">
                    <div className="text-center">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{student.timeRemaining}m</span>
                      </div>
                      <span className="text-xs text-muted-foreground">remaining</span>
                    </div>

                    <div className="text-center">
                      <div>{student.tabSwitches}</div>
                      <span className="text-xs text-muted-foreground">tab switches</span>
                    </div>

                    <div className="text-center">
                      <div className="text-muted-foreground">{student.lastActivity}</div>
                      <span className="text-xs text-muted-foreground">last activity</span>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => onViewStudent(student.id)}
                        data-testid={`button-view-${student.id}`}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant={student.status === 'SUSPICIOUS' ? "destructive" : "outline"}
                        onClick={() => handleFlagStudent(student.id)}
                        data-testid={`button-flag-${student.id}`}
                      >
                        <Flag className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Flags */}
                {student.flags.length > 0 && (
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <span className="text-sm font-medium text-destructive">Flags:</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {student.flags.map((flag, index) => (
                        <Badge key={index} variant="destructive" className="text-xs">
                          {flag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredStudents.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <User className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No students found</h3>
              <p className="text-muted-foreground">
                {searchTerm ? "Try adjusting your search criteria" : "No active exam sessions"}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}