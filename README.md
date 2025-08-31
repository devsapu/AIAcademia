# AIcademy - AI Learning Platform

A modern, responsive AI learning platform built with React, TypeScript, and Vite. AIcademy provides a comprehensive learning experience for students interested in artificial intelligence, machine learning, and deep learning.

## 🚀 Features

### Core Features
- **User Authentication**: Secure login/signup system with React Context
- **Course Management**: Browse, search, and filter AI courses
- **Course Details**: Comprehensive course information with modules
- **User Dashboard**: Track learning progress and enrolled courses
- **Responsive Design**: Mobile-first approach with Tailwind CSS

### Technical Features
- **TypeScript**: Full type safety and better development experience
- **React Router**: Client-side routing with protected routes
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **React Icons**: Beautiful and consistent iconography
- **Toast Notifications**: User feedback with react-toastify
- **Mock API**: Simulated backend with realistic data

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Icons**: React Icons
- **Notifications**: React Toastify
- **State Management**: React Context API

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx      # Custom button component
│   ├── CourseCard.tsx  # Course display card
│   ├── Navbar.tsx      # Navigation header
│   └── Footer.tsx      # Site footer
├── pages/              # Page components
│   ├── Home.tsx        # Landing page
│   ├── Courses.tsx     # Course listing
│   ├── CourseDetail.tsx # Individual course view
│   ├── Login.tsx       # Authentication
│   ├── Signup.tsx      # User registration
│   └── Dashboard.tsx   # User dashboard
├── context/            # React Context providers
│   └── AuthContext.tsx # Authentication state
├── api/                # API service functions
│   └── courseApi.ts    # Course-related API calls
├── types/              # TypeScript type definitions
│   └── index.ts        # Application interfaces
├── data/               # Mock data and utilities
│   └── mockData.ts     # Sample courses and users
├── styles/             # Global styles
│   └── index.css       # Tailwind CSS and custom styles
├── App.tsx             # Main application component
└── main.tsx            # Application entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd aicademy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔐 Authentication

The application includes a mock authentication system for demonstration purposes:

### Demo Account
- **Email**: student@aicademy.com
- **Password**: password123

### Features
- User registration and login
- Protected routes (Dashboard)
- Persistent authentication state
- Mock API responses

## 📚 Sample Data

The application comes with 3 sample AI courses:

1. **Introduction to Machine Learning** - Beginner level
2. **Deep Learning with Neural Networks** - Intermediate level  
3. **Natural Language Processing Fundamentals** - Intermediate level

Each course includes:
- Detailed descriptions
- Module breakdowns
- Instructor information
- Ratings and enrollment data
- Course images and tags

## 🎨 UI Components

### Button Component
- Multiple variants (primary, secondary, outline, ghost)
- Different sizes (sm, md, lg)
- Loading states and disabled states
- Customizable styling

### CourseCard Component
- Responsive course display
- Course metadata (rating, duration, students)
- Enrollment status
- Interactive elements

### Navigation
- Responsive navbar with mobile menu
- User authentication status
- Dynamic navigation based on user state

## 🔧 Configuration

### Tailwind CSS
- Custom color palette with primary/secondary colors
- Responsive breakpoints
- Custom component classes
- Utility-first approach

### Environment Variables
- API base URL configuration
- Development vs production settings

## 🚧 Future Enhancements

### Backend Integration
- Replace mock APIs with real backend services
- JWT token authentication
- User profile management
- Course enrollment system

### Additional Features
- Video player integration
- Progress tracking
- Certificate generation
- Discussion forums
- Live sessions
- Payment processing

### Performance
- Code splitting and lazy loading
- Image optimization
- Caching strategies
- PWA capabilities

## 📱 Responsive Design

The application is built with a mobile-first approach:
- Responsive grid layouts
- Mobile navigation menu
- Touch-friendly interactions
- Optimized for all screen sizes

## 🧪 Testing

To add testing to the project:

1. **Install testing dependencies**
   ```bash
   npm install -D vitest @testing-library/react @testing-library/jest-dom
   ```

2. **Configure Vite for testing**
   ```bash
   npm install -D jsdom
   ```

3. **Run tests**
   ```bash
   npm test
   ```

## 📦 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`

### Deploy to Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- React team for the amazing framework
- Vite team for the fast build tool
- Tailwind CSS for the utility-first CSS framework
- React Icons for the beautiful icon set

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Happy Learning! 🚀**
# AIAcademia
