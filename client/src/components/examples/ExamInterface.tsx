import ExamInterface from '../ExamInterface';

export default function ExamInterfaceExample() {
  return (
    <ExamInterface
      examTitle="Mathematics Final Exam"
      duration={120} // 2 hours
      questions={[]} // Will use mock data
      onSubmitExam={(answers) => {
        console.log('Exam submitted with answers:', answers);
        alert('Exam submitted successfully!');
      }}
      onAutoSave={(answers) => {
        console.log('Auto-saving answers:', answers);
      }}
    />
  );
}