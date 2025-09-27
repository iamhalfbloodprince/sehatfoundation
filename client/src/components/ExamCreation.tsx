import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Save, ArrowLeft, Upload } from "lucide-react";

interface ExamConfig {
  title: string;
  description: string;
  duration: number; // minutes
  maxAttempts: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  negativeMarking: boolean;
  negativeMarkingPercent: number;
  showResults: boolean;
  passingScore: number;
}

interface ExamCreationProps {
  onSave: (config: ExamConfig) => void;
  onCancel: () => void;
  initialData?: Partial<ExamConfig>;
}

const defaultConfig: ExamConfig = {
  title: '',
  description: '',
  duration: 60,
  maxAttempts: 1,
  shuffleQuestions: true,
  shuffleOptions: true,
  negativeMarking: false,
  negativeMarkingPercent: 25,
  showResults: true,
  passingScore: 60
};

export default function ExamCreation({ onSave, onCancel, initialData }: ExamCreationProps) {
  const [config, setConfig] = useState<ExamConfig>({ ...defaultConfig, ...initialData });
  const [currentStep, setCurrentStep] = useState(1);
  const [saving, setSaving] = useState(false);

  const updateConfig = (field: keyof ExamConfig, value: any) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!config.title.trim()) {
      alert('Please enter an exam title');
      return;
    }
    
    setSaving(true);
    console.log('Saving exam configuration:', config);
    
    setTimeout(() => {
      onSave(config);
      setSaving(false);
    }, 1000);
  };

  const steps = [
    { id: 1, title: 'Basic Info', description: 'Exam title and description' },
    { id: 2, title: 'Settings', description: 'Duration and attempts' },
    { id: 3, title: 'Configuration', description: 'Advanced options' },
    { id: 4, title: 'Questions', description: 'Add questions' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onCancel} data-testid="button-back">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-semibold">Create New Exam</h1>
              <p className="text-muted-foreground">Design and configure your exam</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-8">
            {steps.map((step, index) => (
              <div 
                key={step.id} 
                className={`flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
              >
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-semibold ${
                    currentStep >= step.id 
                      ? 'bg-primary text-primary-foreground border-primary' 
                      : 'border-muted-foreground text-muted-foreground'
                  }`}>
                    {step.id}
                  </div>
                  <div className="text-center mt-2">
                    <div className="text-sm font-medium">{step.title}</div>
                    <div className="text-xs text-muted-foreground">{step.description}</div>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-px mx-4 ${
                    currentStep > step.id ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>

          {/* Step Content */}
          <Card>
            <CardContent className="p-8">
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-semibold mb-6">Basic Information</h2>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="title">Exam Title *</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Mathematics Final Exam"
                      value={config.title}
                      onChange={(e) => updateConfig('title', e.target.value)}
                      data-testid="input-exam-title"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the exam content and instructions..."
                      value={config.description}
                      onChange={(e) => updateConfig('description', e.target.value)}
                      rows={4}
                      data-testid="textarea-exam-description"
                    />
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-semibold mb-6">Exam Settings</h2>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="duration">Duration (minutes)</Label>
                      <Select value={config.duration.toString()} onValueChange={(value) => updateConfig('duration', parseInt(value))}>
                        <SelectTrigger data-testid="select-duration">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="30">30 minutes</SelectItem>
                          <SelectItem value="45">45 minutes</SelectItem>
                          <SelectItem value="60">1 hour</SelectItem>
                          <SelectItem value="90">1.5 hours</SelectItem>
                          <SelectItem value="120">2 hours</SelectItem>
                          <SelectItem value="180">3 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="attempts">Maximum Attempts</Label>
                      <Select value={config.maxAttempts.toString()} onValueChange={(value) => updateConfig('maxAttempts', parseInt(value))}>
                        <SelectTrigger data-testid="select-attempts">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 attempt</SelectItem>
                          <SelectItem value="2">2 attempts</SelectItem>
                          <SelectItem value="3">3 attempts</SelectItem>
                          <SelectItem value="5">5 attempts</SelectItem>
                          <SelectItem value="-1">Unlimited</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="passing-score">Passing Score (%)</Label>
                    <Input
                      id="passing-score"
                      type="number"
                      min="0"
                      max="100"
                      value={config.passingScore}
                      onChange={(e) => updateConfig('passingScore', parseInt(e.target.value) || 0)}
                      data-testid="input-passing-score"
                    />
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-semibold mb-6">Advanced Configuration</h2>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label>Shuffle Questions</Label>
                        <p className="text-sm text-muted-foreground">Present questions in random order for each student</p>
                      </div>
                      <Switch
                        checked={config.shuffleQuestions}
                        onCheckedChange={(checked) => updateConfig('shuffleQuestions', checked)}
                        data-testid="switch-shuffle-questions"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label>Shuffle Answer Options</Label>
                        <p className="text-sm text-muted-foreground">Randomize the order of answer choices</p>
                      </div>
                      <Switch
                        checked={config.shuffleOptions}
                        onCheckedChange={(checked) => updateConfig('shuffleOptions', checked)}
                        data-testid="switch-shuffle-options"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label>Show Results to Students</Label>
                        <p className="text-sm text-muted-foreground">Allow students to see their scores after completion</p>
                      </div>
                      <Switch
                        checked={config.showResults}
                        onCheckedChange={(checked) => updateConfig('showResults', checked)}
                        data-testid="switch-show-results"
                      />
                    </div>

                    <div className="space-y-4 p-4 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Negative Marking</Label>
                          <p className="text-sm text-muted-foreground">Deduct marks for incorrect answers</p>
                        </div>
                        <Switch
                          checked={config.negativeMarking}
                          onCheckedChange={(checked) => updateConfig('negativeMarking', checked)}
                          data-testid="switch-negative-marking"
                        />
                      </div>
                      
                      {config.negativeMarking && (
                        <div className="space-y-2">
                          <Label>Percentage to deduct (%)</Label>
                          <Select 
                            value={config.negativeMarkingPercent.toString()} 
                            onValueChange={(value) => updateConfig('negativeMarkingPercent', parseInt(value))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="25">25%</SelectItem>
                              <SelectItem value="33">33%</SelectItem>
                              <SelectItem value="50">50%</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-semibold mb-6">Add Questions</h2>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <Card className="hover-elevate cursor-pointer" data-testid="card-upload-csv">
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Upload className="h-5 w-5" />
                          Bulk Upload
                        </CardTitle>
                        <CardDescription>Import questions from CSV/Excel file</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Button className="w-full">
                          Choose File
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="hover-elevate cursor-pointer" data-testid="card-add-manual">
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Plus className="h-5 w-5" />
                          Add Manually
                        </CardTitle>
                        <CardDescription>Create questions one by one</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Button variant="outline" className="w-full">
                          Add Question
                        </Button>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Question Bank Preview</CardTitle>
                      <CardDescription>0 questions added</CardDescription>
                    </CardHeader>
                    <CardContent className="text-center py-8 text-muted-foreground">
                      No questions added yet. Use the options above to start building your question bank.
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between mt-8 pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                  data-testid="button-previous-step"
                >
                  Previous
                </Button>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={onCancel}>
                    Cancel
                  </Button>
                  
                  {currentStep === steps.length ? (
                    <Button onClick={handleSave} disabled={saving} data-testid="button-save-exam">
                      <Save className="h-4 w-4 mr-2" />
                      {saving ? "Saving..." : "Save Exam"}
                    </Button>
                  ) : (
                    <Button
                      onClick={() => setCurrentStep(Math.min(steps.length, currentStep + 1))}
                      data-testid="button-next-step"
                    >
                      Next
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}