import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">
          Welcome, {user.firstName} {user.lastName}!
        </h1>
        
        <div className="grid md:grid-cols-3 gap-6">
          {user.role === 'STUDENT' && (
            <>
              <Link to="/student/courses" className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
                <div className="text-indigo-600 text-4xl mb-4">📚</div>
                <h3 className="text-xl font-bold mb-2">Browse Courses</h3>
                <p className="text-gray-600">Explore available courses and enroll</p>
              </Link>
              <Link to="/student/my-courses" className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
                <div className="text-green-600 text-4xl mb-4">🎓</div>
                <h3 className="text-xl font-bold mb-2">My Courses</h3>
                <p className="text-gray-600">View your enrolled courses</p>
              </Link>
            </>
          )}
          
          {user.role === 'INSTRUCTOR' && (
            <>
              <Link to="/instructor/courses" className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
                <div className="text-indigo-600 text-4xl mb-4">📖</div>
                <h3 className="text-xl font-bold mb-2">My Courses</h3>
                <p className="text-gray-600">Manage your courses</p>
              </Link>
              <Link to="/instructor/create-course" className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
                <div className="text-green-600 text-4xl mb-4">➕</div>
                <h3 className="text-xl font-bold mb-2">Create Course</h3>
                <p className="text-gray-600">Add a new course</p>
              </Link>
            </>
          )}
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-purple-600 text-4xl mb-4">👤</div>
            <h3 className="text-xl font-bold mb-2">Profile</h3>
            <p className="text-gray-600">Role: <span className="font-semibold">{user.role}</span></p>
            <p className="text-gray-600">Email: <span className="font-semibold">{user.email}</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
