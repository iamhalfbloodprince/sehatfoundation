import LoginForm from '../LoginForm';

export default function LoginFormExample() {
  return (
    <LoginForm 
      onLogin={(credentials) => {
        console.log('Login successful:', credentials);
        alert(`Logged in as ${credentials.username} (${credentials.role})`);
      }}
    />
  );
}