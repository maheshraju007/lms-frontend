import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { courseService } from '../services/api';
import Spinner from '../components/Spinner';

const StatCard = ({ emoji, label, value, color }) => (
  <div className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${color}`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-500 text-sm">{label}</p>
        <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
      </div>
      <span className="text-4xl">{emoji}</span>
    </div>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      if (user.role === 'STUDENT') {
        const res = await courseService.getMyCourses();
        const enrolled = res.data.length;
        const progresses = res.data.map(c => {
          const saved = localStorage.getItem(`progress-${c.id}`);
          const completed = saved ? JSON.parse(saved).length : 0;
          const total = c.lessons?.length || 0;
          return total > 0 ? Math.round((completed / total) * 100) : 0;
        });
        const avgProgress = progresses.length
          ? Math.round(progresses.reduce((a, b) => a + b, 0) / progresses.length)
          : 0;
        const completed = progresses.filter(p => p === 100).length;
        setStats({ enrolled, avgProgress, completed });
      } else {
        const res = await courseService.getInstructorCourses();
        const totalCourses = res.data.length;
        const totalStudents = res.data.reduce((sum, c) => sum + (c.enrolledStudents?.length || 0), 0);
        const totalLessons = res.data.reduce((sum, c) => sum + (c.lessons?.length || 0), 0);
        setStats({ totalCourses, totalStudents, totalLessons });
      }
    } catch {
      setStats({});
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Welcome back, {user.firstName}! 👋
        </h1>
        <p className="text-gray-500 mb-8">Here's what's happening with your learning today.</p>

        {loading ? <Spinner /> : (
          <>
            {user.role === 'STUDENT' && stats && (
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <StatCard emoji="🎓" label="Enrolled Courses" value={stats.enrolled} color="border-indigo-500" />
                <StatCard emoji="📈" label="Avg. Progress" value={`${stats.avgProgress}%`} color="border-green-500" />
                <StatCard emoji="✅" label="Completed" value={stats.completed} color="border-purple-500" />
              </div>
            )}
            {user.role === 'INSTRUCTOR' && stats && (
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <StatCard emoji="📖" label="My Courses" value={stats.totalCourses} color="border-indigo-500" />
                <StatCard emoji="👥" label="Total Students" value={stats.totalStudents} color="border-green-500" />
                <StatCard emoji="📝" label="Total Lessons" value={stats.totalLessons} color="border-blue-500" />
              </div>
            )}
          </>
        )}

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
