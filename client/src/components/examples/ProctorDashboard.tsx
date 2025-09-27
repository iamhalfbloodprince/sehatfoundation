import ProctorDashboard from '../ProctorDashboard';

export default function ProctorDashboardExample() {
  return (
    <ProctorDashboard
      proctorName="Prof. Michael Chen"
      onFlagStudent={(studentId, reason) => {
        console.log(`Flagged student ${studentId}:`, reason);
        alert(`Student ${studentId} flagged for: ${reason}`);
      }}
      onViewStudent={(studentId) => {
        console.log(`Viewing student ${studentId}`);
        alert(`Opening detailed view for student ${studentId}`);
      }}
    />
  );
}