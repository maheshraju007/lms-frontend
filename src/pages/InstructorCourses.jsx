import { useState, useEffect } from 'react';
import { courseService } from '../services/api';
import { Link } from 'react-router-dom';
import Toast from '../components/Toast';
import Spinner from '../components/Spinner';

const InstructorCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [modal, setModal] = useState(null);
  const [lessonForm, setLessonForm] = useState({ title: '', content: '', orderIndex: 1, videoUrl: '' });

  useEffect(() => { loadCourses(); }, []);

  const loadCourses = async () => {
    try {
      const response = await courseService.getInstructorCourses();
      setCourses(response.data);
    } catch (error) {
      console.error('Failed to load courses', error);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (courseId) => {
    setLessonForm({ title: '', content: '', orderIndex: 1, videoUrl: '' });
    setModal({ courseId });
  };

  const handleAddLesson = async (e) => {
    e.preventDefault();
    try {
      await courseService.addLesson(modal.courseId, lessonForm);
      setToast({ message: 'Lesson added successfully!', type: 'success' });
      setModal(null);
      loadCourses();
    } catch {
      setToast({ message: 'Failed to add lesson', type: 'error' });
    }
  };

  if (loading) return <div className="min-h-screen bg-gray-50"><Spinner /></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {modal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add Lesson</h2>
            <form onSubmit={handleAddLesson} className="space-y-3">
              <input
                type="text" placeholder="Lesson Title" value={lessonForm.title}
                onChange={e => setLessonForm({ ...lessonForm, title: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
              <textarea
                placeholder="Content" value={lessonForm.content}
                onChange={e => setLessonForm({ ...lessonForm, content: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                rows="4" required
              />
              <input
                type="number" placeholder="Order" value={lessonForm.orderIndex} min="1"
                onChange={e => setLessonForm({ ...lessonForm, orderIndex: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="url" placeholder="Video URL (optional)" value={lessonForm.videoUrl}
                onChange={e => setLessonForm({ ...lessonForm, videoUrl: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">Add Lesson</button>
                <button type="button" onClick={() => setModal(null)} className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">My Courses</h1>
          <Link to="/instructor/create-course" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
            + Create Course
          </Link>
        </div>

        {courses.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-7xl mb-4">📖</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No courses yet</h3>
            <p className="text-gray-500 mb-6">Start by creating your first course.</p>
            <Link to="/instructor/create-course" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
              Create Course
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="h-40 bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                  <span className="text-white text-6xl">📖</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{course.title}</h3>
                  {course.category && (
                    <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full mb-3 inline-block">{course.category}</span>
                  )}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500 space-y-1">
                      <div>👥 {course.enrolledStudents?.length || 0} students</div>
                      <div>📝 {course.lessons?.length || 0} lessons</div>
                    </div>
                    <button
                      onClick={() => openModal(course.id)}
                      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
                    >
                      + Add Lesson
                    </button>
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

export default InstructorCourses;
