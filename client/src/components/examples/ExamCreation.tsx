import ExamCreation from '../ExamCreation';

export default function ExamCreationExample() {
  return (
    <ExamCreation
      onSave={(config) => {
        console.log('Exam configuration saved:', config);
        alert(`Exam "${config.title}" created successfully!`);
      }}
      onCancel={() => {
        console.log('Exam creation cancelled');
        alert('Returning to dashboard...');
      }}
      initialData={{
        title: '',
        description: ''
      }}
    />
  );
}