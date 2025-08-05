import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Users,
  Award,
  BookOpen,
  Calendar,
  Star,
  ChevronRight,
  Trophy,
  Target,
  Heart,
} from "lucide-react";

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [counters, setCounters] = useState({
    students: 0,
    teachers: 0,
    awards: 0,
    years: 0,
  });

  const heroSlides = [
    {
      title: "Excellence in Education",
      subtitle: "Shaping Tomorrow's Leaders Today",
      image: "./Start/StartImg1.jpeg",
    },
    {
      title: "Innovation & Learning",
      subtitle: "Where Knowledge Meets Character",
      image: "./Start/StartImg2.jpeg",
    },
    {
      title: "Bright Futures Ahead",
      subtitle: "Every Child Deserves the Best",
      image: "./Start/StartImg3.jpeg",
    },
  ];

  const achievements = [
    { label: "Happy Students", value: 2500, icon: Users },
    { label: "Expert Teachers", value: 120, icon: BookOpen },
    { label: "Awards Won", value: 45, icon: Award },
    { label: "Years of Excellence", value: 14, icon: Calendar },
  ];

  const notices = [
    {
      title: "Admissions Open 2024-25",
      date: "Dec 15, 2024",
      type: "admission",
      icon: "🎓",
    },
    {
      title: "Annual Sports Day",
      date: "Dec 20, 2024",
      type: "event",
      icon: "🏆",
    },
    {
      title: "Parent-Teacher Meeting",
      date: "Dec 22, 2024",
      type: "meeting",
      icon: "👥",
    },
    {
      title: "Winter Break Schedule",
      date: "Dec 25, 2024",
      type: "holiday",
      icon: "❄️",
    },
  ];

  const students = [
    {
      name: "Arya Sharma",
      class: "Class XII",
      achievement: "National Science Olympiad Winner",
      image:
        "./Start/StartImg4.jpeg",
    },
    {
      name: "Raj Patel",
      class: "Class X",
      achievement: "State Level Math Champion",
      image:
        "./Start/StartImg5.jpeg",
    },
    {
      name: "Priya Singh",
      class: "Class XI",
      achievement: "Best Speaker - Model UN",
      image:
        "./Start/StartImg6.jpeg",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCounters({
        students: 2500,
        teachers: 120,
        awards: 45,
        years: 14,
      });
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-transform duration-1000 ease-in-out ${
              index === currentSlide
                ? "translate-x-0"
                : index < currentSlide
                ? "-translate-x-full"
                : "translate-x-full"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10"></div>
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex items-center justify-center">
              <div className="text-center text-white max-w-4xl px-4">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl mb-8 animate-fade-in-up animation-delay-200">
                  {slide.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
                  <button className="px-8 py-4 bg-theme-primary text-white rounded-full font-semibold hover:bg-theme-primary/90 transition-all duration-300 hover:scale-105 shadow-lg">
                    Explore Programs
                  </button>
                  <button className="px-8 py-4 bg-white/20 backdrop-blur text-white rounded-full font-semibold hover:bg-white/30 transition-all duration-300 border border-white/30">
                    Watch Virtual Tour
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-white scale-125" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Welcome Message */}
      <section className="py-20 bg-gradient-to-br from-theme-primary/5 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-theme-primary/10 text-theme-primary rounded-full text-sm font-medium">
                Principal's Message
              </div>
              <h2 className="text-4xl font-bold text-gray-900">
                Welcome to QB365 School Academy
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                "At QB365 School Academy, we believe every child is unique and
                deserves an education that nurtures their individual talents
                while building strong character foundations. Our holistic
                approach combines academic excellence with values-based
                learning."
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                "We are committed to creating an environment where students not
                only excel academically but also develop critical thinking,
                creativity, and compassion that will serve them throughout their
                lives."
              </p>
              <div className="flex items-center space-x-4">
                <img
                  src="./Start/StartImg7.jpeg"
                  alt="Principal"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900">
                    Dr. Sunita Verma
                  </p>
                  <p className="text-theme-primary">Principal & Director</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="./Start/StartImg8.jpeg"
                alt="School Building"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-theme-primary/20 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-theme-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-2xl text-gray-900">A+ Grade</p>
                    <p className="text-sm text-gray-600">CBSE Accredited</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Counter */}
      <section className="py-16 bg-theme-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((item, index) => (
              <div key={index} className="text-center group">
                <div className="mb-4 flex justify-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-8 h-8" />
                  </div>
                </div>
                <div
                  className="text-4xl font-bold mb-2 counter"
                  data-target={item.value}
                >
                  {counters[Object.keys(counters)[index]]}+
                </div>
                <p className="text-white/90">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick CTA Blocks */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Quick Access
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need, just a click away
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Admissions Open
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Join our community of learners. Apply now for the 2024-25
                academic session. Limited seats available across all grades.
              </p>
              <button className="flex items-center space-x-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Latest Results
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Celebrating our students' achievements. View the latest exam
                results, merit lists, and academic achievements.
              </p>
              <button className="flex items-center space-x-2 text-green-600 font-semibold hover:text-green-700 transition-colors">
                <span>View Results</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Get in Touch
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Have questions? Our friendly staff is here to help. Contact us
                for admissions, general inquiries, or support.
              </p>
              <button className="flex items-center space-x-2 text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Notices */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Latest Updates
            </h2>
            <p className="text-xl text-gray-600">
              Stay informed with our recent announcements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {notices.map((notice, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200 hover:border-theme-primary/30 transition-all duration-300 hover:shadow-lg group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{notice.icon}</div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      notice.type === "admission"
                        ? "bg-blue-100 text-blue-700"
                        : notice.type === "event"
                        ? "bg-green-100 text-green-700"
                        : notice.type === "meeting"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {notice.type}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-theme-primary transition-colors">
                  {notice.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">{notice.date}</p>
                <button className="flex items-center space-x-1 text-theme-primary font-medium text-sm group-hover:translate-x-1 transition-transform duration-200">
                  <span>Read More</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Stars */}
      <section className="py-20 bg-gradient-to-br from-theme-primary/5 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our Stars
            </h2>
            <p className="text-xl text-gray-600">
              Celebrating our outstanding students and their achievements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {students.map((student, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="relative">
                  <img
                    src={student.image}
                    alt={student.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-theme-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                    <Star className="w-4 h-4 inline mr-1" />
                    Star Student
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {student.name}
                  </h3>
                  <p className="text-theme-primary font-medium mb-3">
                    {student.class}
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {student.achievement}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
