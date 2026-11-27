import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <div className="card">
      <h2>User Dashboard</h2>
      <p>Welcome, <strong>{user.name}</strong>!</p>
      <p>Email: {user.email}</p>
      <p>Role: <span className="badge">{user.role}</span></p>
      <p>This page is visible to any logged-in user.</p>
    </div>
  );
}
