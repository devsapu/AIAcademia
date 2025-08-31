import React from 'react';
import { Course } from '../types';
import { FaStar, FaUsers, FaClock, FaGraduationCap } from 'react-icons/fa';
import Button from './Button';

interface CourseCardProps {
  course: Course;
  onEnroll?: (courseId: string) => void;
  isEnrolled?: boolean;
  showEnrollButton?: boolean;
}

const CourseCard: React.FC<CourseCardProps> = ({
  course,
  onEnroll,
  isEnrolled = false,
  showEnrollButton = true,
}) => {
  const handleEnroll = () => {
    if (onEnroll) {
      onEnroll(course.id);
    }
  };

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

  return (
    <div className="card hover:shadow-lg transition-shadow duration-300">
      {/* Course Image */}
      <div className="relative mb-4">
        <img
          src={course.imageUrl}
          alt={course.title}
          className="w-full h-48 object-cover rounded-lg"
        />
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getLevelColor(course.level)}`}>
            {course.level}
          </span>
        </div>
        <div className="absolute top-3 left-3 flex items-center bg-white bg-opacity-90 px-2 py-1 rounded-full">
          <FaStar className="text-yellow-500 text-sm mr-1" />
          <span className="text-sm font-medium text-gray-800">{course.rating}</span>
        </div>
      </div>

      {/* Course Content */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-gray-900 line-clamp-2">
          {course.title}
        </h3>
        
        <p className="text-gray-600 text-sm line-clamp-3">
          {course.description}
        </p>

        {/* Course Meta */}
        <div className="flex items-center text-sm text-gray-500 space-x-4">
          <div className="flex items-center">
            <FaGraduationCap className="mr-1" />
            <span>{course.instructor}</span>
          </div>
          <div className="flex items-center">
            <FaClock className="mr-1" />
            <span>{course.duration}h</span>
          </div>
          <div className="flex items-center">
            <FaUsers className="mr-1" />
            <span>{course.enrolledStudents}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {course.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between pt-2">
          <div className="text-2xl font-bold text-primary-600">
            ${course.price}
          </div>
          
          {showEnrollButton && (
            <Button
              variant={isEnrolled ? 'secondary' : 'primary'}
              size="sm"
              onClick={handleEnroll}
              disabled={isEnrolled}
            >
              {isEnrolled ? 'Enrolled' : 'Enroll Now'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
