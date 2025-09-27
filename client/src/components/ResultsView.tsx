import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Download, Search, Filter, BarChart3, Users, Clock, CheckCircle } from "lucide-react";

interface StudentResult {
  id: string;
  name: string;
  studentId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number; // minutes
  status: 'COMPLETED' | 'IN_PROGRESS' | 'NOT_STARTED';
  submittedAt?: string;
  attempts: number;
}

interface ExamStats {
  totalStudents: number;
  completed: number;
  inProgress: number;
  notStarted: number;
  averageScore: number;
  highestScore: number;
  lowestScore: number;
  averageTime: number; // minutes
}

interface ResultsViewProps {
  examTitle: string;
  results: StudentResult[];
  stats: ExamStats;
  onExport: (format: 'csv' | 'pdf') => void;
}

const mockResults: StudentResult[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    studentId: 'ST001',
    score: 92,
    totalQuestions: 50,
    correctAnswers: 46,
    timeSpent: 105,
    status: 'COMPLETED',
    submittedAt: '2025-01-15 14:30:00',
    attempts: 1
  },
  {
    id: '2',
    name: 'Bob Smith',
    studentId: 'ST002',
    score: 78,
    totalQuestions: 50,
    correctAnswers: 39,
    timeSpent: 118,
    status: 'COMPLETED',
    submittedAt: '2025-01-15 14:25:00',
    attempts: 1
  },
  {
    id: '3',
    name: 'Carol Davis',
    studentId: 'ST003',
    score: 0,
    totalQuestions: 50,
    correctAnswers: 0,
    timeSpent: 45,
    status: 'IN_PROGRESS',
    attempts: 1
  },
  {
    id: '4',
    name: 'David Wilson',
    studentId: 'ST004',
    score: 0,
    totalQuestions: 50,
    correctAnswers: 0,
    timeSpent: 0,
    status: 'NOT_STARTED',
    attempts: 0
  }
];

const mockStats: ExamStats = {
  totalStudents: 4,
  completed: 2,
  inProgress: 1,
  notStarted: 1,
  averageScore: 85,
  highestScore: 92,
  lowestScore: 78,
  averageTime: 112
};

export default function ResultsView({ 
  examTitle, 
  results = mockResults, 
  stats = mockStats, 
  onExport 
}: ResultsViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<'name' | 'score' | 'timeSpent'>('score');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const getStatusBadge = (status: StudentResult['status']) => {
    switch (status) {
      case 'COMPLETED':
        return <Badge variant="outline" className="text-chart-2"><CheckCircle className="h-3 w-3 mr-1" />Completed</Badge>;
      case 'IN_PROGRESS':
        return <Badge variant="default">In Progress</Badge>;
      case 'NOT_STARTED':
        return <Badge variant="secondary">Not Started</Badge>;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-chart-2';
    if (score >= 60) return 'text-chart-3';
    return 'text-destructive';
  };

  const filteredAndSortedResults = results
    .filter(result => {
      const matchesSearch = result.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           result.studentId.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'ALL' || result.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];
      const multiplier = sortOrder === 'asc' ? 1 : -1;
      
      if (typeof aValue === 'string') {
        return aValue.localeCompare(bValue as string) * multiplier;
      }
      return ((aValue as number) - (bValue as number)) * multiplier;
    });

  const handleExport = (format: 'csv' | 'pdf') => {
    console.log(`Exporting results as ${format.toUpperCase()}`);
    onExport(format);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold">Exam Results</h1>
              <p className="text-muted-foreground">{examTitle}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => handleExport('csv')} data-testid="button-export-csv">
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
              <Button variant="outline" onClick={() => handleExport('pdf')} data-testid="button-export-pdf">
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid gap-6 md:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalStudents}</div>
              <div className="flex gap-4 text-xs text-muted-foreground mt-2">
                <span>{stats.completed} completed</span>
                <span>{stats.inProgress} in progress</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Score</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-2">{stats.averageScore}%</div>
              <p className="text-xs text-muted-foreground">
                Range: {stats.lowestScore}% - {stats.highestScore}%
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Math.round((stats.completed / stats.totalStudents) * 100)}%
              </div>
              <Progress 
                value={(stats.completed / stats.totalStudents) * 100} 
                className="h-2 mt-2"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.averageTime}m</div>
              <p className="text-xs text-muted-foreground">Per completed exam</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
              data-testid="input-search-results"
            />
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48" data-testid="select-status-filter">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Status</SelectItem>
              <SelectItem value="COMPLETED">Completed</SelectItem>
              <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
              <SelectItem value="NOT_STARTED">Not Started</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={(value: 'name' | 'score' | 'timeSpent') => setSortBy(value)}>
            <SelectTrigger className="w-48" data-testid="select-sort">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Sort by Name</SelectItem>
              <SelectItem value="score">Sort by Score</SelectItem>
              <SelectItem value="timeSpent">Sort by Time</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            data-testid="button-sort-order"
          >
            {sortOrder === 'asc' ? '↑' : '↓'}
          </Button>
        </div>

        {/* Results Table */}
        <Card>
          <CardHeader>
            <CardTitle>Student Results</CardTitle>
            <CardDescription>
              Showing {filteredAndSortedResults.length} of {results.length} students
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredAndSortedResults.map((result) => (
                <div 
                  key={result.id} 
                  className="flex items-center justify-between p-4 border rounded-lg hover-elevate"
                  data-testid={`result-row-${result.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{result.name}</h3>
                        <Badge variant="outline" className="text-xs">{result.studentId}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {result.status === 'COMPLETED' && result.submittedAt && 
                          `Submitted: ${new Date(result.submittedAt).toLocaleString()}`
                        }
                        {result.status !== 'COMPLETED' && `Attempts: ${result.attempts}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-sm">
                    {result.status === 'COMPLETED' ? (
                      <>
                        <div className="text-center">
                          <div className={`text-lg font-semibold ${getScoreColor(result.score)}`}>
                            {result.score}%
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {result.correctAnswers}/{result.totalQuestions}
                          </span>
                        </div>

                        <div className="text-center">
                          <div>{result.timeSpent}m</div>
                          <span className="text-xs text-muted-foreground">time spent</span>
                        </div>
                      </>
                    ) : (
                      <div className="text-center">
                        <div className="text-muted-foreground">
                          {result.status === 'IN_PROGRESS' ? `${result.timeSpent}m elapsed` : 'Not started'}
                        </div>
                      </div>
                    )}

                    {getStatusBadge(result.status)}
                  </div>
                </div>
              ))}
            </div>

            {filteredAndSortedResults.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Filter className="h-12 w-12 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No results found</h3>
                <p>Try adjusting your search or filter criteria</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}