import axios from 'axios';
import { Course, ApiResponse } from '../types';
import { mockCourses, getCourseById } from '../data/mockData';

// Base API configuration - in real app, this would point to your backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Mock API functions for now - replace with real API calls when backend is ready

/**
 * Get all available courses
 * TODO: Replace with real API call: GET /api/courses
 */
export const getAllCourses = async (): Promise<Course[]> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // In real app, this would be:
    // const response = await apiClient.get<ApiResponse<Course[]>>('/courses');
    // return response.data.data;
    
    return mockCourses;
  } catch (error) {
    console.error('Error fetching courses:', error);
    throw new Error('Failed to fetch courses');
  }
};

/**
 * Get a specific course by ID
 * TODO: Replace with real API call: GET /api/courses/:id
 */
export const getCourse = async (id: string): Promise<Course | null> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // In real app, this would be:
    // const response = await apiClient.get<ApiResponse<Course>>(`/courses/${id}`);
    // return response.data.data;
    
    const course = getCourseById(id);
    return course || null;
  } catch (error) {
    console.error('Error fetching course:', error);
    throw new Error('Failed to fetch course');
  }
};

/**
 * Search courses by query
 * TODO: Replace with real API call: GET /api/courses/search?q=:query
 */
export const searchCourses = async (query: string): Promise<Course[]> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 400));
    
    // In real app, this would be:
    // const response = await apiClient.get<ApiResponse<Course[]>>(`/courses/search?q=${query}`);
    // return response.data.data;
    
    const filteredCourses = mockCourses.filter(course =>
      course.title.toLowerCase().includes(query.toLowerCase()) ||
      course.description.toLowerCase().includes(query.toLowerCase()) ||
      course.category.toLowerCase().includes(query.toLowerCase())
    );
    
    return filteredCourses;
  } catch (error) {
    console.error('Error searching courses:', error);
    throw new Error('Failed to search courses');
  }
};

/**
 * Enroll user in a course
 * TODO: Replace with real API call: POST /api/courses/:id/enroll
 */
export const enrollInCourse = async (courseId: string): Promise<boolean> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // In real app, this would be:
    // const response = await apiClient.post<ApiResponse<{ success: boolean }>>(`/courses/${courseId}/enroll`);
    // return response.data.data.success;
    
    // For now, just return success
    return true;
  } catch (error) {
    console.error('Error enrolling in course:', error);
    throw new Error('Failed to enroll in course');
  }
};

/**
 * Get user's enrolled courses
 * TODO: Replace with real API call: GET /api/user/courses
 */
export const getUserCourses = async (): Promise<Course[]> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // In real app, this would be:
    // const response = await apiClient.get<ApiResponse<Course[]>>('/user/courses');
    // return response.data.data;
    
    // For now, return mock enrolled courses
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.enrolledCourses) {
      return mockCourses.filter(course => user.enrolledCourses.includes(course.id));
    }
    
    return [];
  } catch (error) {
    console.error('Error fetching user courses:', error);
    throw new Error('Failed to fetch user courses');
  }
};
