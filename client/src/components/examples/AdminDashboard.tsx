import AdminDashboard from '../AdminDashboard';

export default function AdminDashboardExample() {
  return (
    <AdminDashboard
      adminName="Dr. Sarah Wilson"
      stats={{
        totalUsers: 1250,
        totalExams: 45,
        activeExams: 3,
        totalSubmissions: 2890
      }}
      onCreateExam={() => {
        console.log('Create exam clicked');
        alert('Opening exam creation interface...');
      }}
      onManageUsers={() => {
        console.log('Manage users clicked');
        alert('Opening user management interface...');
      }}
      onViewMonitoring={() => {
        console.log('View monitoring clicked');
        alert('Opening live monitoring dashboard...');
      }}
      onExportData={() => {
        console.log('Export data clicked');
        alert('Preparing data export...');
      }}
    />
  );
}