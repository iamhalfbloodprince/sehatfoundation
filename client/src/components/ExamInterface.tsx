import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Clock, Save, Send, ChevronLeft, ChevronRight, AlertTriangle } from "lucide-react";

interface Question {
  id: string;
  text: string;
  type: 'MCQ' | 'MULTI_SELECT' | 'TRUE_FALSE' | 'NUMERIC';
  options?: string[];
  correctAnswer?: any;
}

interface ExamInterfaceProps {
  examTitle: string;
  duration: number; // minutes
  questions: Question[];
  onSubmitExam: (answers: Record<string, any>) => void;
  onAutoSave: (answers: Record<string, any>) => void;
}

const mockQuestions: Question[] = [
  {
    id: '1',
    text: 'What is the derivative of x² + 3x + 2?',
    type: 'MCQ',
    options: ['2x + 3', 'x² + 3', '2x + 2', 'x + 3'],
    correctAnswer: '2x + 3'
  },
  {
    id: '2',
    text: 'Which of the following are programming languages? (Select all that apply)',
    type: 'MULTI_SELECT',
    options: ['Python', 'HTML', 'JavaScript', 'CSS'],
    correctAnswer: ['Python', 'JavaScript']
  },
  {
    id: '3',
    text: 'JavaScript is a compiled language.',
    type: 'TRUE_FALSE',
    options: ['True', 'False'],
    correctAnswer: 'False'
  }
];

export default function ExamInterface({ 
  examTitle, 
  duration, 
  questions = mockQuestions,
  onSubmitExam,
  onAutoSave 
}: ExamInterfaceProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [timeLeft, setTimeLeft] = useState(duration * 60); // convert to seconds
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showWarning, setShowWarning] = useState(false);

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          handleSubmit();
          return 0;
        }
        if (prev <= 300) setShowWarning(true); // 5 minutes warning
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Auto-save effect
  useEffect(() => {
    const autoSaveTimer = setInterval(() => {
      console.log('Auto-saving answers...');
      onAutoSave(answers);
    }, 10000); // Auto-save every 10 seconds

    return () => clearInterval(autoSaveTimer);
  }, [answers]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionId: string, answer: any) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    console.log('Submitting exam with answers:', answers);
    setTimeout(() => {
      onSubmitExam(answers);
      setIsSubmitting(false);
    }, 1000);
  };

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold">{examTitle}</h1>
              <p className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant={showWarning ? "destructive" : "secondary"} className="gap-2">
                <Clock className="h-4 w-4" />
                {formatTime(timeLeft)}
                {showWarning && <AlertTriangle className="h-4 w-4" />}
              </Badge>
            </div>
          </div>
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Progress: {Math.round(progress)}%</span>
              <span>Answered: {answeredCount}/{questions.length}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Question {currentQuestion + 1}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-base leading-relaxed">
                {currentQ.text}
              </div>

              {/* MCQ */}
              {currentQ.type === 'MCQ' && (
                <RadioGroup 
                  value={answers[currentQ.id] || ""} 
                  onValueChange={(value) => handleAnswerChange(currentQ.id, value)}
                >
                  {currentQ.options?.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <RadioGroupItem 
                        value={option} 
                        id={`option-${index}`}
                        data-testid={`radio-option-${index}`}
                      />
                      <Label htmlFor={`option-${index}`} className="cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              )}

              {/* Multi-select */}
              {currentQ.type === 'MULTI_SELECT' && (
                <div className="space-y-2">
                  {currentQ.options?.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`multi-${index}`}
                        checked={(answers[currentQ.id] || []).includes(option)}
                        onCheckedChange={(checked) => {
                          const current = answers[currentQ.id] || [];
                          if (checked) {
                            handleAnswerChange(currentQ.id, [...current, option]);
                          } else {
                            handleAnswerChange(currentQ.id, current.filter((a: string) => a !== option));
                          }
                        }}
                        data-testid={`checkbox-option-${index}`}
                      />
                      <Label htmlFor={`multi-${index}`} className="cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              )}

              {/* True/False */}
              {currentQ.type === 'TRUE_FALSE' && (
                <RadioGroup 
                  value={answers[currentQ.id] || ""} 
                  onValueChange={(value) => handleAnswerChange(currentQ.id, value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="True" id="true" data-testid="radio-true" />
                    <Label htmlFor="true" className="cursor-pointer">True</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="False" id="false" data-testid="radio-false" />
                    <Label htmlFor="false" className="cursor-pointer">False</Label>
                  </div>
                </RadioGroup>
              )}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <Button 
              variant="outline" 
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
              data-testid="button-previous"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>

            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                onClick={() => onAutoSave(answers)}
                data-testid="button-save"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Progress
              </Button>
              
              {currentQuestion === questions.length - 1 ? (
                <Button 
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  data-testid="button-submit"
                >
                  <Send className="h-4 w-4 mr-2" />
                  {isSubmitting ? "Submitting..." : "Submit Exam"}
                </Button>
              ) : (
                <Button 
                  onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
                  data-testid="button-next"
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}