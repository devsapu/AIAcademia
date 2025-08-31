// User authentication types
export interface User {
    id: string;
    email: string;
    name: string;
    avatar?: string;
    enrolledCourses: string[]; // Course IDs
}

export interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
    signup: (email: string, password: string, name: string) => Promise<void>;
    isLoading: boolean;
}

// Course related types
export interface Module {
    id: string;
    title: string;
    description: string;
    duration: number; // in minutes
    videoUrl?: string;
    isCompleted: boolean;
}

export interface Course {
    id: string;
    title: string;
    description: string;
    instructor: string;
    duration: number; // in hours
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    category: string;
    rating: number;
    enrolledStudents: number;
    price: number;
    imageUrl: string;
    modules: Module[];
    tags: string[];
}

// API response types
export interface ApiResponse<T> {
    data: T;
    message: string;
    success: boolean;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface SignupRequest {
    email: string;
    password: string;
    name: string;
}
