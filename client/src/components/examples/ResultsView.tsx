import ResultsView from '../ResultsView';

export default function ResultsViewExample() {
  return (
    <ResultsView
      examTitle="Mathematics Final Exam"
      results={[]} // Will use mock data
      stats={{
        totalStudents: 4,
        completed: 2,
        inProgress: 1,
        notStarted: 1,
        averageScore: 85,
        highestScore: 92,
        lowestScore: 78,
        averageTime: 112
      }}
      onExport={(format) => {
        console.log(`Exporting as ${format}`);
        alert(`Exporting results as ${format.toUpperCase()}...`);
      }}
    />
  );
}