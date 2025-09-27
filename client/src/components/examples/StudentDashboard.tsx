import StudentDashboard from '../StudentDashboard';

export default function StudentDashboardExample() {
  return (
    <StudentDashboard
      studentName="Alex Johnson"
      exams={[]} // Will use mock data from component
      onStartExam={(examId) => {
        console.log('Starting exam:', examId);
        alert(`Starting exam ${examId}`);
      }}
      onViewResults={(examId) => {
        console.log('Viewing results for exam:', examId);
        alert(`Viewing results for exam ${examId}`);
      }}
    />
  );
}