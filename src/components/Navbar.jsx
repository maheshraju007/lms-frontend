import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    isActive ? 'text-white font-semibold border-b-2 border-white pb-0.5' : 'text-indigo-200 hover:text-white transition';

  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <NavLink to="/" className="text-2xl font-bold tracking-tight">
            LMS Platform
          </NavLink>

          <div className="flex items-center gap-6">
            {user ? (
              <>
                <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
                {user.role === 'INSTRUCTOR' && (
                  <NavLink to="/instructor/courses" className={linkClass}>My Courses</NavLink>
                )}
                {user.role === 'STUDENT' && (
                  <>
                    <NavLink to="/student/courses" className={linkClass}>Browse</NavLink>
                    <NavLink to="/student/my-courses" className={linkClass}>My Courses</NavLink>
                  </>
                )}
                <span className="text-sm text-indigo-200">Hi, {user.firstName}</span>
                <button onClick={handleLogout} className="bg-indigo-700 px-4 py-2 rounded hover:bg-indigo-800 text-sm">
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={linkClass}>Login</NavLink>
                <NavLink to="/register" className="bg-indigo-700 px-4 py-2 rounded hover:bg-indigo-800 text-sm">
                  Register
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
