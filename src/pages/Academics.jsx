import React, { useState } from "react";
import {
  BookOpen,
  Download,
  Play,
  Code,
  Music,
  Cpu,
  ChevronDown,
  ChevronRight,
  Calendar,
  Award,
  Users,
  Target,
} from "lucide-react";

const Academics = () => {
  const [expandedClass, setExpandedClass] = useState(null);
  const [selectedCurriculum, setSelectedCurriculum] = useState("cbse");

  const curriculumOptions = [
    {
      id: "cbse",
      name: "CBSE Curriculum",
      description:
        "Central Board of Secondary Education - National curriculum with modern teaching methods",
      features: [
        "Holistic Development",
        "Activity-Based Learning",
        "Continuous Assessment",
        "Global Recognition",
      ],
      grades: "Pre-K to Grade XII",
    },
    {
      id: "icse",
      name: "ICSE Curriculum",
      description:
        "Indian Certificate of Secondary Education - Comprehensive education with practical knowledge",
      features: [
        "Analytical Thinking",
        "Language Proficiency",
        "Creative Expression",
        "Research Skills",
      ],
      grades: "Grade I to Grade X",
    },
  ];

  const classStructure = [
    {
      level: "Pre-Primary",
      classes: ["Nursery", "LKG", "UKG"],
      subjects: [
        "Play Way Learning",
        "Basic Mathematics",
        "Language Development",
        "Art & Craft",
        "Music & Movement",
        "Environmental Awareness",
      ],
      focus:
        "Foundation building through play-based learning and sensory development",
    },
    {
      level: "Primary (I-V)",
      classes: ["Class I", "Class II", "Class III", "Class IV", "Class V"],
      subjects: [
        "English",
        "Mathematics",
        "Science",
        "Social Studies",
        "Hindi",
        "Computer Science",
        "Art",
        "Physical Education",
      ],
      focus:
        "Core subject mastery with emphasis on reading, writing, and basic mathematical concepts",
    },
    {
      level: "Middle School (VI-VIII)",
      classes: ["Class VI", "Class VII", "Class VIII"],
      subjects: [
        "English",
        "Mathematics",
        "Science",
        "Social Studies",
        "Hindi",
        "Sanskrit",
        "Computer Science",
        "Art",
        "Physical Education",
      ],
      focus:
        "Conceptual understanding and critical thinking development across all disciplines",
    },
    {
      level: "Secondary (IX-X)",
      classes: ["Class IX", "Class X"],
      subjects: [
        "English",
        "Mathematics",
        "Science",
        "Social Studies",
        "Hindi",
        "Computer Applications",
        "Physical Education",
      ],
      focus:
        "Board examination preparation with deep subject knowledge and analytical skills",
    },
    {
      level: "Senior Secondary (XI-XII)",
      classes: ["Class XI", "Class XII"],
      subjects: [
        "Science Stream: Physics, Chemistry, Mathematics/Biology",
        "Commerce Stream: Accountancy, Business Studies, Economics",
        "Arts Stream: History, Geography, Political Science, Psychology",
      ],
      focus:
        "Specialization in chosen streams with career guidance and competitive exam preparation",
    },
  ];

  const teachingApproaches = [
    {
      title: "Interactive Learning",
      description:
        "Smart boards, digital content, and multimedia presentations make learning engaging and effective.",
      icon: "💻",
      image: "./Learn/LearnImg1.jpeg",
    },
    {
      title: "Experiential Education",
      description:
        "Hands-on activities, lab experiments, and field trips bring theoretical concepts to life.",
      icon: "🔬",
      image: " ./Learn/LearnImg2.jpeg",
    },
    {
      title: "Personalized Attention",
      description:
        "Small class sizes ensure individual focus and customized learning paths for every student.",
      icon: "👥",
      image: "./Learn/LearnImg3.jpeg",
    },
    {
      title: "Assessment & Feedback",
      description:
        "Continuous evaluation methods help track progress and identify areas for improvement.",
      icon: "📊",
      image: "./Learn/LearnImg4.jpeg",
    },
  ];

  const extraPrograms = [
    {
      title: "Coding & Programming",
      description:
        "Introduction to computer programming, web development, and mobile app creation for future tech leaders.",
      icon: Code,
      color: "from-blue-500 to-blue-600",
      features: [
        "Python Programming",
        "Web Development",
        "Mobile Apps",
        "AI Basics",
      ],
      age: "8+ years",
    },
    {
      title: "Robotics & AI",
      description:
        "Hands-on robotics projects and artificial intelligence concepts to prepare students for the future.",
      icon: Cpu,
      color: "from-purple-500 to-purple-600",
      features: [
        "Robot Building",
        "Arduino Projects",
        "Machine Learning",
        "STEM Competitions",
      ],
      age: "10+ years",
    },
    {
      title: "Music & Performing Arts",
      description:
        "Comprehensive music education including vocal, instrumental, and performing arts programs.",
      icon: Music,
      color: "from-pink-500 to-pink-600",
      features: [
        "Classical Music",
        "Western Music",
        "Dance Forms",
        "Theater Arts",
      ],
      age: "5+ years",
    },
  ];

  return (
    <div className="pt-20">
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-br from-theme-primary/10 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Learn with Us
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our comprehensive academic programs designed to nurture
            young minds, foster creativity, and prepare students for success in
            an ever-evolving world.
          </p>
        </div>
      </section>

      {/* Academic Philosophy */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our Academic Philosophy
              </h2>
              <div className="space-y-6">
                <p className="text-lg text-gray-600 leading-relaxed">
                  At QB365 School Academy, we believe that education is not just
                  about acquiring knowledge, but about developing the whole
                  child. Our academic philosophy is built on the foundation of
                  experiential learning, critical thinking, and character
                  development.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We strive to create an environment where students are not
                  passive recipients of information, but active participants in
                  their learning journey. Our approach encourages curiosity,
                  creativity, and collaboration while maintaining academic rigor
                  and excellence.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="text-center p-4 bg-theme-primary/5 rounded-xl">
                    <div className="text-3xl font-bold text-theme-primary mb-2">
                      15:1
                    </div>
                    <div className="text-sm text-gray-600">
                      Student-Teacher Ratio
                    </div>
                  </div>
                  <div className="text-center p-4 bg-theme-primary/5 rounded-xl">
                    <div className="text-3xl font-bold text-theme-primary mb-2">
                      100%
                    </div>
                    <div className="text-sm text-gray-600">Board Pass Rate</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="./Learn/LearnImg5.jpeg"
                alt="Academic Philosophy"
                className="w-full h-96 object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <Award className="w-8 h-8 text-theme-primary" />
                  <div>
                    <p className="font-bold text-gray-900">Excellence</p>
                    <p className="text-sm text-gray-600">in Education</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Options */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Curriculum Options
            </h2>
            <p className="text-xl text-gray-600">
              Choose the educational pathway that best suits your child's needs
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {curriculumOptions.map((curriculum) => (
              <div
                key={curriculum.id}
                className={`p-8 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                  selectedCurriculum === curriculum.id
                    ? "border-theme-primary bg-theme-primary/5 shadow-lg"
                    : "border-gray-200 bg-white hover:border-theme-primary/50 hover:shadow-md"
                }`}
                onClick={() => setSelectedCurriculum(curriculum.id)}
              >
                <div className="flex items-start justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {curriculum.name}
                  </h3>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedCurriculum === curriculum.id
                        ? "border-theme-primary bg-theme-primary"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedCurriculum === curriculum.id && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {curriculum.description}
                </p>

                <div className="mb-6">
                  <p className="font-semibold text-gray-900 mb-3">
                    Grade Coverage: {curriculum.grades}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {curriculum.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-theme-primary rounded-full"></div>
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Class-wise Subject Structure */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Subject Structure by Grade
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive curriculum designed for progressive learning
            </p>
          </div>

          <div className="space-y-4">
            {classStructure.map((level, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedClass(expandedClass === index ? null : index)
                  }
                  className="w-full p-6 text-left bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex items-center justify-between"
                >
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {level.level}
                    </h3>
                    <p className="text-gray-600">{level.classes.join(", ")}</p>
                  </div>
                  {expandedClass === index ? (
                    <ChevronDown className="w-6 h-6 text-theme-primary" />
                  ) : (
                    <ChevronRight className="w-6 h-6 text-gray-400" />
                  )}
                </button>

                {expandedClass === index && (
                  <div className="p-6 bg-white border-t border-gray-200">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4">
                          Subjects Offered:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {level.subjects.map((subject, subIndex) => (
                            <div
                              key={subIndex}
                              className="flex items-center space-x-2"
                            >
                              <BookOpen className="w-4 h-4 text-theme-primary" />
                              <span className="text-gray-600">{subject}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4">
                          Learning Focus:
                        </h4>
                        <p className="text-gray-600 leading-relaxed">
                          {level.focus}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Calendar Download */}
      <section className="py-16 bg-theme-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Calendar className="w-16 h-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl font-bold mb-4">
              Academic Calendar 2024-25
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Download our comprehensive academic calendar to stay updated with
              all important dates, examinations, holidays, and school events
              throughout the year.
            </p>
            <button className="inline-flex items-center space-x-3 bg-white text-theme-primary px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg hover:shadow-xl">
              <Download className="w-5 h-5" />
              <span>Download Academic Calendar</span>
            </button>
          </div>
        </div>
      </section>

      {/* Teaching Approaches */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Teaching Approaches
            </h2>
            <p className="text-xl text-gray-600">
              Innovative methods that make learning effective and enjoyable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teachingApproaches.map((approach, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={approach.image}
                  alt={approach.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-8">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="text-3xl">{approach.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {approach.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {approach.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extra Academic Programs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Specialized Programs
            </h2>
            <p className="text-xl text-gray-600">
              Beyond the classroom - programs that prepare students for the
              future
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {extraPrograms.map((program, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-2 group"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${program.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <program.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {program.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {program.description}
                </p>

                <div className="mb-6">
                  <p className="font-semibold text-gray-900 mb-3">
                    Program Highlights:
                  </p>
                  <ul className="space-y-2">
                    {program.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center space-x-2"
                      >
                        <div className="w-2 h-2 bg-theme-primary rounded-full"></div>
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-500">
                    Age: {program.age}
                  </span>
                  <button className="flex items-center space-x-2 text-theme-primary font-semibold hover:text-theme-primary/80 transition-colors">
                    <span>Learn More</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-theme-primary to-theme-secondary ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Begin Your Child's Academic Journey?
          </h2>
          <p className="text-xl mb-8 text-gray-600 opacity-90">
            Join our community of learners and give your child the foundation
            they need for a bright future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-theme-primary rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg">
              Schedule a Campus Visit
            </button>
            <button className="px-8 py-4 bg-white text-theme-primary rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg">
              Download Prospectus
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
