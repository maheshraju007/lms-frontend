import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-gray-800 mb-4">
            Welcome to LMS Platform
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Your gateway to knowledge and learning excellence
          </p>
          
          {!user ? (
            <div className="flex justify-center gap-4">
              <Link to="/register" className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-indigo-700">
                Get Started
              </Link>
              <Link to="/login" className="bg-white text-indigo-600 px-8 py-3 rounded-lg text-lg border-2 border-indigo-600 hover:bg-indigo-50">
                Login
              </Link>
            </div>
          ) : (
            <Link to="/dashboard" className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-indigo-700 inline-block">
              Go to Dashboard
            </Link>
          )}
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="text-5xl mb-4">📚</div>
            <h3 className="text-2xl font-bold mb-3">Rich Content</h3>
            <p className="text-gray-600">Access a wide variety of courses across multiple disciplines</p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="text-5xl mb-4">👨‍🏫</div>
            <h3 className="text-2xl font-bold mb-3">Expert Instructors</h3>
            <p className="text-gray-600">Learn from experienced professionals in their fields</p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="text-5xl mb-4">🎓</div>
            <h3 className="text-2xl font-bold mb-3">Flexible Learning</h3>
            <p className="text-gray-600">Study at your own pace, anytime and anywhere</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
