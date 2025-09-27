import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, FileText, CheckCircle, AlertCircle, Play, Eye } from "lucide-react";

interface Exam {
  id: string;
  title: string;
  description: string;
  duration: number; // minutes
  totalQuestions: number;
  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
  score?: number;
  startTime?: string;
  endTime?: string;
}

interface StudentDashboardProps {
  studentName: string;
  exams: Exam[];
  onStartExam: (examId: string) => void;
  onViewResults: (examId: string) => void;
}

const mockExams: Exam[] = [
  {
    id: '1',
    title: 'Mathematics Final Exam',
    description: 'Comprehensive exam covering algebra, calculus, and statistics',
    duration: 120,
    totalQuestions: 50,
    status: 'NOT_STARTED'
  },
  {
    id: '2',
    title: 'Computer Science Midterm',
    description: 'Data structures, algorithms, and programming concepts',
    duration: 90,
    totalQuestions: 40,
    status: 'IN_PROGRESS',
    startTime: '2025-01-15 10:00:00'
  },
  {
    id: '3',
    title: 'Physics Quiz',
    description: 'Mechanics and thermodynamics',
    duration: 45,
    totalQuestions: 20,
    status: 'COMPLETED',
    score: 85,
    endTime: '2025-01-14 14:30:00'
  }
];

export default function StudentDashboard({ 
  studentName, 
  exams = mockExams, 
  onStartExam, 
  onViewResults 
}: StudentDashboardProps) {
  const [selectedExam, setSelectedExam] = useState<string | null>(null);

  const getStatusBadge = (status: Exam['status']) => {
    switch (status) {
      case 'NOT_STARTED':
        return <Badge variant="secondary" className="gap-1"><AlertCircle className="h-3 w-3" />Not Started</Badge>;
      case 'IN_PROGRESS':
        return <Badge variant="default" className="gap-1"><Clock className="h-3 w-3" />In Progress</Badge>;
      case 'COMPLETED':
        return <Badge variant="outline" className="gap-1 text-chart-2"><CheckCircle className="h-3 w-3" />Completed</Badge>;
    }
  };

  const handleExamAction = (exam: Exam) => {
    if (exam.status === 'NOT_STARTED' || exam.status === 'IN_PROGRESS') {
      console.log(`Starting/continuing exam: ${exam.title}`);
      onStartExam(exam.id);
    } else if (exam.status === 'COMPLETED') {
      console.log(`Viewing results for: ${exam.title}`);
      onViewResults(exam.id);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-semibold">Welcome back, {studentName}</h1>
          <p className="text-muted-foreground">Here are your assigned exams</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {exams.map((exam) => (
            <Card 
              key={exam.id} 
              className={`hover-elevate transition-all cursor-pointer ${
                selectedExam === exam.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedExam(exam.id)}
              data-testid={`card-exam-${exam.id}`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{exam.title}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {exam.description}
                    </CardDescription>
                  </div>
                  {getStatusBadge(exam.status)}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{exam.duration} min</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span>{exam.totalQuestions} questions</span>
                  </div>
                </div>

                {exam.score && (
                  <div className="text-sm">
                    <span className="text-muted-foreground">Score: </span>
                    <span className="font-semibold text-chart-2">{exam.score}%</span>
                  </div>
                )}

                <Button 
                  className="w-full" 
                  variant={exam.status === 'COMPLETED' ? 'outline' : 'default'}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleExamAction(exam);
                  }}
                  data-testid={`button-exam-action-${exam.id}`}
                >
                  {exam.status === 'NOT_STARTED' && (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Start Exam
                    </>
                  )}
                  {exam.status === 'IN_PROGRESS' && (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Continue
                    </>
                  )}
                  {exam.status === 'COMPLETED' && (
                    <>
                      <Eye className="h-4 w-4 mr-2" />
                      View Results
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}