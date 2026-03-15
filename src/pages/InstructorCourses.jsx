import { useState, useEffect } from 'react';
import { courseService } from '../services/api';
import { Link } from 'react-router-dom';
import Toast from '../components/Toast';

const InstructorCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [modal, setModal] = useState(null); // { courseId }
  const [lessonForm, setLessonForm] = useState({ title: '', content: '', orderIndex: 1, videoUrl: '' });

  useEffect(() => {
    loadCourses();
  }, []);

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
    } catch {
      setToast({ message: 'Failed to add lesson', type: 'error' });
    }
  };

  if (loading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {modal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add Lesson</h2>
            <form onSubmit={handleAddLesson} className="space-y-3">
              <input
                type="text"
                placeholder="Lesson Title"
                value={lessonForm.title}
                onChange={e => setLessonForm({ ...lessonForm, title: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
              <textarea
                placeholder="Content"
                value={lessonForm.content}
                onChange={e => setLessonForm({ ...lessonForm, content: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                rows="4"
                required
              />
              <input
                type="number"
                placeholder="Order"
                value={lessonForm.orderIndex}
                onChange={e => setLessonForm({ ...lessonForm, orderIndex: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                min="1"
              />
              <input
                type="url"
                placeholder="Video URL (optional)"
                value={lessonForm.videoUrl}
                onChange={e => setLessonForm({ ...lessonForm, videoUrl: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
                  Add Lesson
                </button>
                <button type="button" onClick={() => setModal(null)} className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">My Courses</h1>
          <Link to="/instructor/create-course" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
            Create New Course
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
              <div className="h-48 bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                <span className="text-white text-6xl">📖</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    {course.enrolledStudents?.length || 0} students
                  </span>
                  <button
                    onClick={() => openModal(course.id)}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    + Add Lesson
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {courses.length === 0 && (
          <div className="text-center text-gray-500 py-12">
            You haven't created any courses yet
          </div>
        )}
      </div>
    </div>
  );
};

export default InstructorCourses;
