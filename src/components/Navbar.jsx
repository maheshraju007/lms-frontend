import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold">
            LMS Platform
          </Link>
          
          <div className="flex items-center gap-6">
            {user ? (
              <>
                <Link to="/dashboard" className="hover:text-indigo-200">Dashboard</Link>
                {user.role === 'INSTRUCTOR' && (
                  <Link to="/instructor/courses" className="hover:text-indigo-200">My Courses</Link>
                )}
                {user.role === 'STUDENT' && (
                  <Link to="/student/courses" className="hover:text-indigo-200">Browse Courses</Link>
                )}
                <span className="text-sm">Welcome, {user.firstName}</span>
                <button onClick={handleLogout} className="bg-indigo-700 px-4 py-2 rounded hover:bg-indigo-800">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-indigo-200">Login</Link>
                <Link to="/register" className="bg-indigo-700 px-4 py-2 rounded hover:bg-indigo-800">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
