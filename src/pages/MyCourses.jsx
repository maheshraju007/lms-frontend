import { useState, useEffect } from 'react';
import { courseService } from '../services/api';
import { useNavigate, Link } from 'react-router-dom';
import Spinner from '../components/Spinner';

const MyCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    courseService.getMyCourses()
      .then(res => setCourses(res.data))
      .catch(err => console.error('Failed to load courses', err))
      .finally(() => setLoading(false));
  }, []);

  const getProgress = (course) => {
    const saved = localStorage.getItem(`progress-${course.id}`);
    const completed = saved ? JSON.parse(saved).length : 0;
    const total = course.lessons?.length || 0;
    return { completed, total, pct: total > 0 ? Math.round((completed / total) * 100) : 0 };
  };

  if (loading) return <div className="min-h-screen bg-gray-50"><Spinner /></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">My Enrolled Courses</h1>

        {courses.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-7xl mb-4">🎓</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No courses yet</h3>
            <p className="text-gray-500 mb-6">You haven't enrolled in any courses yet.</p>
            <Link to="/student/courses" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
              Browse Courses
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {courses.map((course) => {
              const { completed, total, pct } = getProgress(course);
              return (
                <div key={course.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                  <div className="h-40 bg-gradient-to-r from-green-500 to-teal-600 flex items-center justify-center">
                    <span className="text-white text-6xl">🎓</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="text-xl font-bold">{course.title}</h3>
                      {pct === 100 && <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">✓ Done</span>}
                    </div>
                    {course.category && (
                      <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full mb-3 inline-block">{course.category}</span>
                    )}
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>

                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Progress</span>
                        <span>{completed}/{total} lessons · {pct}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${pct === 100 ? 'bg-green-500' : 'bg-indigo-500'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">By {course.instructor?.firstName}</span>
                      <button
                        onClick={() => navigate(`/course/${course.id}`)}
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 text-sm"
                      >
                        {pct > 0 ? 'Continue' : 'Start'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCourses;
