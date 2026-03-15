import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (data) => api.post('/auth/register', data),
};

export const courseService = {
  getAllCourses: () => api.get('/student/courses'),
  getCourse: (id) => api.get(`/student/courses/${id}`),
  getCourseLessons: (id) => api.get(`/student/courses/${id}/lessons`),
  enrollCourse: (id) => api.post(`/student/courses/${id}/enroll`),
  getMyCourses: () => api.get('/student/my-courses'),
  createCourse: (data) => api.post('/instructor/courses', data),
  getInstructorCourses: () => api.get('/instructor/my-courses'),
  addLesson: (courseId, data) => api.post(`/instructor/courses/${courseId}/lessons`, data),
};

export default api;
