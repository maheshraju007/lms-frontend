import { useState, useEffect } from 'react';
import { courseService } from '../services/api';
import { useNavigate } from 'react-router-dom';
import Toast from '../components/Toast';
import Spinner from '../components/Spinner';

const StudentCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  useEffect(() => { loadCourses(); }, []);

  const loadCourses = async () => {
    try {
      const response = await courseService.getAllCourses();
      setCourses(response.data);
    } catch (error) {
      console.error('Failed to load courses', error);
      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId) => {
    try {
      await courseService.enrollCourse(courseId);
      setToast({ message: 'Successfully enrolled!', type: 'success' });
      loadCourses();
    } catch {
      setToast({ message: 'Enrollment failed', type: 'error' });
    }
  };

  const categories = [...new Set(courses.map(c => c.category).filter(Boolean))];
  const filtered = courses.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) &&
    (selectedCategory === '' || c.category === selectedCategory)
  );

  if (loading) return <div className="min-h-screen bg-gray-50"><Spinner /></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Available Courses</h1>

        <div className="flex flex-wrap gap-3 mb-6">
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 min-w-[200px] px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">All Categories</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-7xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No courses found</h3>
            <p className="text-gray-500">Try adjusting your search or filter.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {filtered.map((course) => (
              <div key={course.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition flex flex-col">
                <div className="h-40 bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white text-6xl">📚</span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-xl font-bold">{course.title}</h3>
                  </div>
                  <div className="flex gap-2 mb-3 flex-wrap">
                    {course.category && (
                      <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">{course.category}</span>
                    )}
                    {course.lessons?.length > 0 && (
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">📝 {course.lessons.length} lessons</span>
                    )}
                  </div>
                  <p className="text-gray-600 text-sm mb-4 flex-1 line-clamp-2">{course.description}</p>
                  <div className="flex justify-between items-center gap-2 mt-auto">
                    <span className="text-sm text-gray-500">By {course.instructor?.firstName}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate(`/course/${course.id}`)}
                        className="bg-gray-200 text-gray-700 px-3 py-2 rounded hover:bg-gray-300 text-sm"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => handleEnroll(course.id)}
                        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 text-sm"
                      >
                        Enroll
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentCourses;
