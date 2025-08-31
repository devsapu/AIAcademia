import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaStar, FaUsers, FaClock, FaGraduationCap, FaPlay, FaCheck, FaLock } from 'react-icons/fa';
import { Course, Module } from '../types';
import { getCourse } from '../api/courseApi';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';

const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  useEffect(() => {
    const fetchCourse = async () => {
      if (!id) return;
      
      try {
        setIsLoading(true);
        const courseData = await getCourse(id);
        if (courseData) {
          setCourse(courseData);
          // Select first module by default
          if (courseData.modules.length > 0) {
            setSelectedModule(courseData.modules[0].id);
          }
        } else {
          navigate('/courses');
        }
      } catch (error) {
        console.error('Error fetching course:', error);
        navigate('/courses');
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourse();
  }, [id, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading course...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h2>
          <Button onClick={() => navigate('/courses')}>
            Back to Courses
          </Button>
        </div>
      </div>
    );
  }

  const isEnrolled = user?.enrolledCourses.includes(course.id) || false;

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleEnroll = () => {
    // TODO: Implement enrollment logic
    console.log('Enrolling in course:', course.id);
  };

  const handleModuleClick = (moduleId: string) => {
    if (isEnrolled) {
      setSelectedModule(moduleId);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate('/courses')}
            className="flex items-center text-gray-600 hover:text-primary-600 transition-colors duration-200"
          >
            <FaArrowLeft className="mr-2" />
            Back to Courses
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Course Header */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="mb-4">
                <span className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${getLevelColor(course.level)}`}>
                  {course.level}
                </span>
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {course.title}
              </h1>
              
              <p className="text-gray-600 text-lg mb-6">
                {course.description}
              </p>

              {/* Course Meta */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="flex items-center">
                  <FaGraduationCap className="text-primary-600 mr-2" />
                  <span className="text-sm text-gray-600">{course.instructor}</span>
                </div>
                <div className="flex items-center">
                  <FaClock className="text-primary-600 mr-2" />
                  <span className="text-sm text-gray-600">{course.duration}h</span>
                </div>
                <div className="flex items-center">
                  <FaUsers className="text-primary-600 mr-2" />
                  <span className="text-sm text-gray-600">{course.enrolledStudents} students</span>
                </div>
                <div className="flex items-center">
                  <FaStar className="text-yellow-500 mr-2" />
                  <span className="text-sm text-gray-600">{course.rating}/5</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {course.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Course Image */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
              <img
                src={course.imageUrl}
                alt={course.title}
                className="w-full h-64 object-cover"
              />
            </div>

            {/* Modules */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Modules</h2>
              <div className="space-y-3">
                {course.modules.map((module, index) => (
                  <div
                    key={module.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                      selectedModule === module.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => handleModuleClick(module.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-primary-600">
                            {index + 1}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{module.title}</h3>
                          <p className="text-sm text-gray-600">{module.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-sm text-gray-500">{module.duration} min</span>
                        {isEnrolled ? (
                          <FaPlay className="text-primary-600" />
                        ) : (
                          <FaLock className="text-gray-400" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Enrollment Card */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-primary-600 mb-2">
                    ${course.price}
                  </div>
                  <p className="text-gray-600">One-time payment</p>
                </div>

                {isEnrolled ? (
                  <div className="text-center">
                    <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg mb-4">
                      <FaCheck className="inline mr-2" />
                      Enrolled
                    </div>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => navigate('/dashboard')}
                    >
                      Go to Dashboard
                    </Button>
                  </div>
                ) : (
                  <Button
                    className="w-full mb-4"
                    size="lg"
                    onClick={handleEnroll}
                  >
                    Enroll Now
                  </Button>
                )}

                <div className="text-sm text-gray-600 space-y-2">
                  <div className="flex items-center">
                    <FaCheck className="text-green-500 mr-2" />
                    Lifetime access
                  </div>
                  <div className="flex items-center">
                    <FaCheck className="text-green-500 mr-2" />
                    Certificate of completion
                  </div>
                  <div className="flex items-center">
                    <FaCheck className="text-green-500 mr-2" />
                    Mobile and desktop access
                  </div>
                  <div className="flex items-center">
                    <FaCheck className="text-green-500 mr-2" />
                    30-day money-back guarantee
                  </div>
                </div>
              </div>

              {/* Course Stats */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">What you'll learn</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Understand fundamental AI concepts and algorithms</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Build practical AI applications</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Master industry-standard tools and frameworks</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Get hands-on experience with real projects</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
