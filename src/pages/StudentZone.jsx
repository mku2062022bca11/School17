import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Lock, Calendar, BookOpen, ClipboardList, FileText, Download, Bell, Eye, EyeOff, ChevronDown, ChevronRight, Clock, AlertCircle } from 'lucide-react';

const StudentZone = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [expandedClass, setExpandedClass] = useState(null);
  const [loginData, setLoginData] = useState({ username: '', password: '' });

  const weeklyTimetable = [
    {
      class: 'Class VI A',
      schedule: {
        Monday: [
          { time: '8:00-8:45', subject: 'Mathematics', teacher: 'Mrs. Sharma' },
          { time: '8:45-9:30', subject: 'English', teacher: 'Mr. Gupta' },
          { time: '9:30-10:15', subject: 'Science', teacher: 'Dr. Patel' },
          { time: '10:15-10:30', subject: 'Break', teacher: '' },
          { time: '10:30-11:15', subject: 'Social Studies', teacher: 'Ms. Singh' },
          { time: '11:15-12:00', subject: 'Hindi', teacher: 'Mrs. Verma' },
          { time: '12:00-12:45', subject: 'Computer Science', teacher: 'Mr. Kumar' }
        ],
        Tuesday: [
          { time: '8:00-8:45', subject: 'Science', teacher: 'Dr. Patel' },
          { time: '8:45-9:30', subject: 'Mathematics', teacher: 'Mrs. Sharma' },
          { time: '9:30-10:15', subject: 'English', teacher: 'Mr. Gupta' },
          { time: '10:15-10:30', subject: 'Break', teacher: '' },
          { time: '10:30-11:15', subject: 'Physical Education', teacher: 'Coach Raj' },
          { time: '11:15-12:00', subject: 'Art & Craft', teacher: 'Ms. Priya' },
          { time: '12:00-12:45', subject: 'Social Studies', teacher: 'Ms. Singh' }
        ]
      }
    },
    {
      class: 'Class VI B', 
      schedule: {
        Monday: [
          { time: '8:00-8:45', subject: 'English', teacher: 'Mr. Gupta' },
          { time: '8:45-9:30', subject: 'Mathematics', teacher: 'Mrs. Sharma' },
          { time: '9:30-10:15', subject: 'Hindi', teacher: 'Mrs. Verma' },
          { time: '10:15-10:30', subject: 'Break', teacher: '' },
          { time: '10:30-11:15', subject: 'Science', teacher: 'Dr. Patel' },
          { time: '11:15-12:00', subject: 'Social Studies', teacher: 'Ms. Singh' },
          { time: '12:00-12:45', subject: 'Music', teacher: 'Mr. Ravi' }
        ]
      }
    }
  ];

  const eLearningPlatforms = [
    {
      name: 'GreenField LMS',
      description: 'Our primary learning management system with courses, assignments, and resources',
      url: '#',
      color: 'from-blue-500 to-blue-600',
      icon: '📚'
    },
    {
      name: 'Khan Academy',
      description: 'Free online courses, lessons and practice',
      url: '#',
      color: 'from-green-500 to-green-600',
      icon: '🎓'
    },
    {
      name: 'BYJU\'S Learning',
      description: 'Interactive video lessons and personalized learning',
      url: '#',
      color: 'from-purple-500 to-purple-600',
      icon: '📱'
    },
    {
      name: 'Vedantu Live Classes',
      description: 'Live interactive classes with expert teachers',
      url: '#',
      color: 'from-red-500 to-red-600',
      icon: '📹'
    }
  ];

  const upcomingHomework = [
    {
      subject: 'Mathematics',
      title: 'Chapter 5: Fractions - Exercise 5.3',
      dueDate: '2024-12-20',
      status: 'pending',
      priority: 'high',
      description: 'Complete all questions from exercise 5.3, show working for word problems'
    },
    {
      subject: 'English',
      title: 'Essay Writing: My Favorite Season',
      dueDate: '2024-12-22',
      status: 'pending',
      priority: 'medium',
      description: 'Write a 200-word essay about your favorite season with reasons'
    },
    {
      subject: 'Science',
      title: 'Lab Report: Plant Growth Experiment',
      dueDate: '2024-12-25',
      status: 'pending',
      priority: 'medium',
      description: 'Submit observations and conclusions from the plant growth experiment'
    },
    {
      subject: 'Social Studies',
      title: 'Map Work: Indian States and Capitals',
      dueDate: '2024-12-18',
      status: 'overdue',
      priority: 'high',
      description: 'Complete the map marking all states and their capitals'
    }
  ];

  const studentResources = [
    {
      category: 'Study Notes',
      items: [
        { name: 'Mathematics Formula Sheet', type: 'PDF', size: '2.5 MB' },
        { name: 'Science Lab Manual', type: 'PDF', size: '8.1 MB' },
        { name: 'English Grammar Guide', type: 'PDF', size: '3.2 MB' },
        { name: 'History Timeline Notes', type: 'PDF', size: '1.8 MB' }
      ]
    },
    {
      category: 'Study Guides',
      items: [
        { name: 'Exam Preparation Checklist', type: 'PDF', size: '1.2 MB' },
        { name: 'Time Management Tips', type: 'PDF', size: '800 KB' },
        { name: 'Memory Techniques Guide', type: 'PDF', size: '1.5 MB' }
      ]
    },
    {
      category: 'Practice Papers',
      items: [
        { name: 'Mathematics Sample Papers', type: 'PDF', size: '4.2 MB' },
        { name: 'Science Mock Test Series', type: 'PDF', size: '5.8 MB' },
        { name: 'English Comprehension Practice', type: 'PDF', size: '2.1 MB' }
      ]
    }
  ];

  const examResults = [
    {
      exam: 'Mid-Term Examination - October 2024',
      date: '2024-10-15',
      status: 'Published',
      percentage: '85.6%',
      rank: '12',
      subjects: [
        { name: 'Mathematics', marks: '89/100', grade: 'A1' },
        { name: 'Science', marks: '82/100', grade: 'A2' },
        { name: 'English', marks: '88/100', grade: 'A1' },
        { name: 'Social Studies', marks: '84/100', grade: 'A2' },
        { name: 'Hindi', marks: '85/100', grade: 'A2' }
      ]
    },
    {
      exam: 'Unit Test 2 - September 2024',
      date: '2024-09-20',
      status: 'Published',
      percentage: '78.4%',
      rank: '18',
      subjects: [
        { name: 'Mathematics', marks: '76/100', grade: 'B1' },
        { name: 'Science', marks: '84/100', grade: 'A2' },
        { name: 'English', marks: '82/100', grade: 'A2' },
        { name: 'Social Studies', marks: '75/100', grade: 'B1' },
        { name: 'Hindi', marks: '75/100', grade: 'B1' }
      ]
    }
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginData.username && loginData.password) {
      setIsLoggedIn(true);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'overdue': return 'text-red-600';
      case 'pending': return 'text-orange-600';
      case 'completed': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="pt-20 min-h-screen bg-gradient-to-br from-theme-primary/5 to-white flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-theme-primary to-theme-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Scholar Space</h1>
              <p className="text-gray-600">Sign in to access your student portal</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Student ID / Email
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={loginData.username}
                    onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-transparent"
                    placeholder="Enter your student ID or email"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginData.password}
                    onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-transparent"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-theme-primary text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Sign In
              </button>
            </form>

            <div className="mt-6 text-center space-y-2">
              <Link to="/contact" className="text-sm text-theme-primary hover:underline">
                Forgot your password?
              </Link>
              <p className="text-xs text-gray-500">
                Need help? Contact the school office at +91 98765 43210
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-12 bg-gradient-to-br from-theme-primary/10 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome back, {loginData.username}</h1>
              <p className="text-xl text-gray-600">Class VI A • Roll No: 15 • Academic Year 2024-25</p>
            </div>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="px-6 py-2 bg-theme-primary/10 text-theme-primary rounded-lg hover:bg-theme-primary/20 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <div className="text-2xl font-bold text-blue-600">85.6%</div>
              <div className="text-sm text-gray-600">Last Exam</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <div className="text-2xl font-bold text-green-600">96.2%</div>
              <div className="text-sm text-gray-600">Attendance</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-xl">
              <div className="text-2xl font-bold text-orange-600">4</div>
              <div className="text-sm text-gray-600">Pending Tasks</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <div className="text-2xl font-bold text-purple-600">12</div>
              <div className="text-sm text-gray-600">Class Rank</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column - Timetable & E-Learning */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Weekly Timetable */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-3">
              <Calendar className="w-6 h-6 text-theme-primary" />
              <span>Weekly Timetable</span>
            </h2>
            
            <div className="space-y-4">
              {weeklyTimetable.map((classData, index) => (
                <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setExpandedClass(expandedClass === index ? null : index)}
                    className="w-full p-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
                  >
                    <h3 className="font-semibold text-gray-900">{classData.class}</h3>
                    {expandedClass === index ? (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                  
                  {expandedClass === index && (
                    <div className="p-4 bg-white">
                      {Object.entries(classData.schedule).map(([day, schedule]) => (
                        <div key={day} className="mb-6 last:mb-0">
                          <h4 className="font-semibold text-gray-900 mb-3 text-lg">{day}</h4>
                          <div className="space-y-2">
                            {schedule.map((period, periodIndex) => (
                              <div key={periodIndex} className={`flex items-center justify-between p-3 rounded-lg ${
                                period.subject === 'Break' ? 'bg-yellow-50 border-l-4 border-yellow-400' : 'bg-gray-50'
                              }`}>
                                <div className="flex items-center space-x-4">
                                  <div className="flex items-center space-x-2">
                                    <Clock className="w-4 h-4 text-gray-500" />
                                    <span className="text-sm font-medium text-gray-600">{period.time}</span>
                                  </div>
                                  <span className="font-medium text-gray-900">{period.subject}</span>
                                </div>
                                {period.teacher && (
                                  <span className="text-sm text-gray-600">{period.teacher}</span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* E-Learning Platforms */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-3">
              <BookOpen className="w-6 h-6 text-theme-primary" />
              <span>E-Learning Platforms</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {eLearningPlatforms.map((platform, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${platform.color} rounded-xl flex items-center justify-center text-2xl`}>
                      {platform.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-2">{platform.name}</h3>
                      <p className="text-sm text-gray-600 mb-4 leading-relaxed">{platform.description}</p>
                      <button className="text-theme-primary font-medium hover:text-theme-primary/80 transition-colors">
                        Access Platform →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Homework & Resources */}
        <div className="space-y-8">
          
          {/* Upcoming Homework */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
              <ClipboardList className="w-5 h-5 text-theme-primary" />
              <span>Upcoming Homework</span>
            </h2>
            
            <div className="space-y-4">
              {upcomingHomework.map((homework, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 text-sm">{homework.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(homework.priority)}`}>
                      {homework.priority}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{homework.subject}</p>
                  <p className="text-xs text-gray-500 mb-3 leading-relaxed">{homework.description}</p>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-medium ${getStatusColor(homework.status)}`}>
                      Due: {new Date(homework.dueDate).toLocaleDateString()}
                    </span>
                    {homework.status === 'overdue' && (
                      <AlertCircle className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Student Resources */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
              <FileText className="w-5 h-5 text-theme-primary" />
              <span>Study Resources</span>
            </h2>
            
            <div className="space-y-6">
              {studentResources.map((category, index) => (
                <div key={index}>
                  <h3 className="font-semibold text-gray-900 mb-3">{category.category}</h3>
                  <div className="space-y-2">
                    {category.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 text-sm">{item.name}</p>
                          <p className="text-xs text-gray-500">{item.type} • {item.size}</p>
                        </div>
                        <Download className="w-4 h-4 text-theme-primary" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Exam Results */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
              <Bell className="w-5 h-5 text-theme-primary" />
              <span>Recent Results</span>
            </h2>
            
            <div className="space-y-4">
              {examResults.map((result, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-gray-900 text-sm">{result.exam}</h3>
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      {result.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div className="text-center p-2 bg-blue-50 rounded">
                      <div className="text-lg font-bold text-blue-600">{result.percentage}</div>
                      <div className="text-xs text-gray-600">Percentage</div>
                    </div>
                    <div className="text-center p-2 bg-purple-50 rounded">
                      <div className="text-lg font-bold text-purple-600">#{result.rank}</div>
                      <div className="text-xs text-gray-600">Class Rank</div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">
                    Published on {new Date(result.date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentZone;