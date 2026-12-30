import { Navigate } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

export default function ProtectedRoute({ children }) {
  const { isAuthed, authLoading } = useAdmin();
  if (authLoading) return <div className="page container">Checking admin session...</div>;
  if (!isAuthed) return <Navigate to="/admin/login" replace />;
  return children;
}