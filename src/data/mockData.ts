import { Course, User } from '../types';

// Mock courses data
export const mockCourses: Course[] = [
    {
        id: '1',
        title: 'Introduction to Machine Learning',
        description: 'Learn the fundamentals of machine learning algorithms, data preprocessing, and model evaluation. Perfect for beginners who want to understand the basics of AI.',
        instructor: 'Dr. Sarah Johnson',
        duration: 12,
        level: 'Beginner',
        category: 'Machine Learning',
        rating: 4.8,
        enrolledStudents: 1247,
        price: 99.99,
        imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop',
        modules: [
            {
                id: '1-1',
                title: 'What is Machine Learning?',
                description: 'Introduction to the concept and applications of machine learning',
                duration: 45,
                isCompleted: false
            },
            {
                id: '1-2',
                title: 'Data Preprocessing',
                description: 'Learn how to clean and prepare data for ML algorithms',
                duration: 60,
                isCompleted: false
            },
            {
                id: '1-3',
                title: 'Linear Regression',
                description: 'Understanding and implementing linear regression models',
                duration: 75,
                isCompleted: false
            }
        ],
        tags: ['Python', 'Scikit-learn', 'Data Science', 'Statistics']
    },
    {
        id: '2',
        title: 'Deep Learning with Neural Networks',
        description: 'Master deep learning concepts including neural networks, convolutional networks, and recurrent networks. Build real-world AI applications.',
        instructor: 'Prof. Michael Chen',
        duration: 18,
        level: 'Intermediate',
        category: 'Deep Learning',
        rating: 4.9,
        enrolledStudents: 892,
        price: 149.99,
        imageUrl: 'https://images.unsplash.com/photo-1673187730327-0c0c4b4b4b4b?w=400&h=250&fit=crop',
        modules: [
            {
                id: '2-1',
                title: 'Neural Network Basics',
                description: 'Understanding neurons, layers, and activation functions',
                duration: 60,
                isCompleted: false
            },
            {
                id: '2-2',
                title: 'Convolutional Neural Networks',
                description: 'Building CNN models for image recognition',
                duration: 90,
                isCompleted: false
            },
            {
                id: '2-3',
                title: 'Recurrent Neural Networks',
                description: 'Working with sequential data and time series',
                duration: 75,
                isCompleted: false
            }
        ],
        tags: ['TensorFlow', 'PyTorch', 'Computer Vision', 'NLP']
    },
    {
        id: '3',
        title: 'Natural Language Processing Fundamentals',
        description: 'Explore the world of NLP with practical applications in text analysis, sentiment analysis, and language generation.',
        instructor: 'Dr. Emily Rodriguez',
        duration: 15,
        level: 'Intermediate',
        category: 'NLP',
        rating: 4.7,
        enrolledStudents: 634,
        price: 129.99,
        imageUrl: 'https://images.unsplash.com/photo-1673187730327-0c0c4b4b4b4c?w=400&h=250&fit=crop',
        modules: [
            {
                id: '3-1',
                title: 'Text Preprocessing',
                description: 'Tokenization, stemming, and text cleaning techniques',
                duration: 50,
                isCompleted: false
            },
            {
                id: '3-2',
                title: 'Word Embeddings',
                description: 'Understanding Word2Vec, GloVe, and modern embeddings',
                duration: 70,
                isCompleted: false
            },
            {
                id: '3-3',
                title: 'Sentiment Analysis',
                description: 'Building models to analyze text sentiment',
                duration: 65,
                isCompleted: false
            }
        ],
        tags: ['NLTK', 'SpaCy', 'Transformers', 'BERT']
    }
];

// Mock user data
export const mockUser: User = {
    id: 'user-1',
    email: 'student@aicademy.com',
    name: 'Alex Thompson',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    enrolledCourses: ['1', '3']
};

// Helper function to get course by ID
export const getCourseById = (id: string): Course | undefined => {
    return mockCourses.find(course => course.id === id);
};

// Helper function to get enrolled courses for a user
export const getUserEnrolledCourses = (user: User): Course[] => {
    return mockCourses.filter(course => user.enrolledCourses.includes(course.id));
};
