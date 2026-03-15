import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courseService } from '../services/api';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedLesson, setSelectedLesson] = useState(null);

  useEffect(() => {
    loadCourse();
  }, [id]);

  const loadCourse = async () => {
    try {
      const [courseRes, lessonsRes] = await Promise.all([
        courseService.getCourse(id),
        courseService.getCourseLessons(id)
      ]);
      setCourse(courseRes.data);
      const sortedLessons = [...lessonsRes.data].sort((a, b) => a.orderIndex - b.orderIndex);
      if (sortedLessons.length > 0) setSelectedLesson(sortedLessons[0]);
      // attach lessons to course for display
      courseRes.data.lessons = sortedLessons;
      setCourse({...courseRes.data, lessons: sortedLessons});
    } catch (error) {
      console.error('Failed to load course', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (!course) return <div className="text-center py-8">Course not found</div>;

  const sortedLessons = course.lessons ? [...course.lessons].sort((a, b) => a.orderIndex - b.orderIndex) : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-12">
        <div className="container mx-auto px-4">
          <button onClick={() => navigate(-1)} className="mb-4 text-white hover:text-gray-200">
            ← Back
          </button>
          <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
          <p className="text-lg mb-2">{course.description}</p>
          <div className="flex gap-4 text-sm">
            <span>📚 {sortedLessons.length} Lessons</span>
            <span>👨‍🏫 {course.instructor?.firstName} {course.instructor?.lastName}</span>
            <span>🏷️ {course.category}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Lessons Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4">
              <h2 className="text-xl font-bold mb-4">Course Content</h2>
              <div className="space-y-2">
                {sortedLessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    onClick={() => setSelectedLesson(lesson)}
                    className={`w-full text-left p-3 rounded-lg transition ${
                      selectedLesson?.id === lesson.id
                        ? 'bg-indigo-100 border-l-4 border-indigo-600'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-indigo-600 font-bold">{lesson.orderIndex}.</span>
                      <span className="text-sm font-medium">{lesson.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Lesson Content */}
          <div className="md:col-span-2">
            {selectedLesson ? (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-4">{selectedLesson.title}</h2>
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed">{selectedLesson.content}</p>
                </div>
                
                {selectedLesson.videoUrl && (
                  <div className="mt-6">
                    <video controls className="w-full rounded-lg">
                      <source src={selectedLesson.videoUrl} type="video/mp4" />
                    </video>
                  </div>
                )}

                <div className="flex justify-between mt-8">
                  <button
                    onClick={() => {
                      const currentIndex = sortedLessons.findIndex(l => l.id === selectedLesson.id);
                      if (currentIndex > 0) setSelectedLesson(sortedLessons[currentIndex - 1]);
                    }}
                    disabled={sortedLessons[0]?.id === selectedLesson.id}
                    className="px-6 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
                  >
                    ← Previous
                  </button>
                  <button
                    onClick={() => {
                      const currentIndex = sortedLessons.findIndex(l => l.id === selectedLesson.id);
                      if (currentIndex < sortedLessons.length - 1) setSelectedLesson(sortedLessons[currentIndex + 1]);
                    }}
                    disabled={sortedLessons[sortedLessons.length - 1]?.id === selectedLesson.id}
                    className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
                  >
                    Next →
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
                No lessons available yet
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
