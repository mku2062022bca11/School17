import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Quote,
  Users,
  Target,
  Heart,
  Lightbulb,
  Shield,
} from "lucide-react";

const AboutUs = () => {
  const [currentLeader, setCurrentLeader] = useState(0);

  const foundingStory = [
    {
      year: "2010",
      title: "The Beginning",
      description:
        "Founded by Dr. Sunita Verma and her team of educators with a vision to create holistic education.",
      image:
        "./Who/WhoImg1.jpeg",
    },
    {
      year: "2013",
      title: "First Milestone",
      description:
        "Achieved CBSE affiliation and welcomed our first batch of 200 students across all grades.",
      image:
        "./Who/WhoImg2.jpeg",
    },
    {
      year: "2018",
      title: "Excellence Recognized",
      description:
        "Received the 'Best School Award' from the State Education Board for outstanding performance.",
      image:
        "./Who/WhoImg3.jpeg",
    },
    {
      year: "2024",
      title: "Today",
      description:
        "Proudly serving 2500+ students with state-of-the-art facilities and innovative teaching methods.",
      image:
        "./Who/WhoImg4.jpeg",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Excellence",
      description:
        "Striving for the highest standards in everything we do, from academics to character development.",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Heart,
      title: "Compassion",
      description:
        "Teaching empathy, kindness, and understanding towards all members of our community.",
      color: "from-red-500 to-red-600",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "Embracing creative thinking and modern teaching methods to enhance learning experiences.",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      icon: Shield,
      title: "Integrity",
      description:
        "Building strong moral foundations and ethical values in every student we nurture.",
      color: "from-green-500 to-green-600",
    },
    {
      icon: Users,
      title: "Community",
      description:
        "Creating a supportive environment where everyone feels valued, respected, and included.",
      color: "from-purple-500 to-purple-600",
    },
  ];

  const leadership = [
    {
      name: "Dr. Sunita Verma",
      position: "Principal & Director",
      qualification: "Ph.D. in Education, M.Ed.",
      experience: "25+ years",
      image:
        "./Who/WhoImg5.jpeg",
      bio: "Dr. Verma brings over two decades of educational excellence and leadership. Her vision of holistic education has shaped thousands of young minds.",
    },
    {
      name: "Mr. Rajesh Kumar",
      position: "Vice Principal (Academics)",
      qualification: "M.Sc. Physics, B.Ed.",
      experience: "20+ years",
      image:
        "./Who/WhoImg6.jpeg",
      bio: "Leading our academic excellence initiatives, Mr. Kumar ensures that our curriculum remains innovative and student-centered.",
    },
    {
      name: "Ms. Priya Sharma",
      position: "Vice Principal (Administration)",
      qualification: "MBA, M.A. Psychology",
      experience: "18+ years",
      image:
        "./Who/WhoImg7.jpeg",
      bio: "Ms. Sharma oversees all administrative functions and student welfare programs with dedication and efficiency.",
    },
  ];

  const boardMembers = [
    {
      name: "Dr. Amit Gupta",
      position: "Chairman",
      quote: "Education is the foundation of a progressive society.",
      image:
        "./Who/WhoImg8.jpeg",
    },
    {
      name: "Mrs. Kavita Singh",
      position: "Trustee",
      quote: "Every child deserves quality education and individual attention.",
      image:
        "./Who/WhoImg9.jpeg",
    },
    {
      name: "Mr. Vikram Patel",
      position: "Secretary",
      quote: "Innovation in education creates leaders of tomorrow.",
      image:
        "./Who/WhoImg10.jpeg",
    },
  ];

  return (
    <div className="pt-20">
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-br from-theme-primary/10 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Who We Are</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            At GreenField Scholars Academy, we are more than just an educational
            institution. We are a community dedicated to nurturing young minds,
            building character, and creating future leaders.
          </p>
        </div>
      </section>

      {/* Founding Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600">
              From humble beginnings to educational excellence
            </p>
          </div>

          <div className="space-y-16">
            {foundingStory.map((story, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } items-center gap-12`}
              >
                <div className="flex-1">
                  <div className="inline-block px-4 py-2 bg-theme-primary text-white rounded-full text-sm font-bold mb-4">
                    {story.year}
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    {story.title}
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {story.description}
                  </p>
                </div>
                <div className="flex-1">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-80 object-cover rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Our Vision
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To be the leading educational institution that nurtures globally
                competent, socially responsible, and emotionally intelligent
                individuals who contribute positively to society.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-theme-primary rounded-full"></div>
                  <span className="text-gray-700">
                    Excellence in holistic education
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-theme-primary rounded-full"></div>
                  <span className="text-gray-700">
                    Character-driven learning environment
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-theme-primary rounded-full"></div>
                  <span className="text-gray-700">
                    Global citizenship preparation
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To provide quality education that develops critical thinking,
                creativity, and compassion while maintaining the highest
                standards of academic excellence and character development.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">
                    Innovative teaching methodologies
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">
                    Individual student attention
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">
                    Community engagement focus
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Welcome */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-theme-primary/5 to-white p-12 rounded-3xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="relative">
                  <Quote className="absolute -top-12 -left-5 w-12 h-12 text-theme-primary/20" />
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">
                    Principal's Welcome Letter
                  </h3>
                  <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                    <p>Dear Students, Parents, and Community Members,</p>
                    <p>
                      It gives me immense pleasure to welcome you to GreenField
                      Scholars Academy, where education meets excellence and
                      dreams take flight. For over a decade, we have been
                      committed to providing an educational experience that goes
                      beyond textbooks and examinations.
                    </p>
                    <p>
                      Our approach to education is holistic, focusing not just
                      on academic achievement but on the overall development of
                      each child. We believe that every student is unique, with
                      their own set of talents, interests, and potential waiting
                      to be unlocked.
                    </p>
                    <p>
                      At GreenField Scholars Academy, we strive to create an
                      atmosphere where learning is joyful, meaningful, and
                      transformative. Our dedicated faculty, state-of-the-art
                      facilities, and innovative curriculum work together to
                      ensure that our students are prepared for the challenges
                      and opportunities of the 21st century.
                    </p>
                    <p>
                      Thank you for choosing us as your partner in your child's
                      educational journey.
                    </p>
                  </div>
                  <div className="mt-8">
                    <p className="font-bold text-gray-900">Dr. Sunita Verma</p>
                    <p className="text-theme-primary">Principal & Director</p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="./Who/WhoImg11.jpeg"
                  alt="Principal"
                  className="w-full h-96 object-cover rounded-2xl shadow-xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-center">
                    <p className="font-bold text-2xl text-theme-primary">25+</p>
                    <p className="text-sm text-gray-600">Years Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* School Values */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-300">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.slice(0, 3).map((value, index) => (
              <div key={index} className="relative group">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-gray-600 transition-all duration-300 h-full">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                  <p className="text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
            {values.slice(3).map((value, index) => (
              <div key={index} className="relative group">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-gray-600 transition-all duration-300 h-full">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                  <p className="text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600">
              Experienced educators dedicated to your child's success
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentLeader * 100}%)` }}
              >
                {leadership.map((leader, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                      <div className="order-2 lg:order-1">
                        <h3 className="text-3xl font-bold text-gray-900 mb-2">
                          {leader.name}
                        </h3>
                        <p className="text-xl text-theme-primary font-semibold mb-4">
                          {leader.position}
                        </p>
                        <div className="space-y-2 mb-6">
                          <p className="text-gray-600">
                            <span className="font-semibold">
                              Qualification:
                            </span>{" "}
                            {leader.qualification}
                          </p>
                          <p className="text-gray-600">
                            <span className="font-semibold">Experience:</span>{" "}
                            {leader.experience}
                          </p>
                        </div>
                        <p className="text-lg text-gray-600 leading-relaxed">
                          {leader.bio}
                        </p>
                      </div>
                      <div className="order-1 lg:order-2">
                        <img
                          src={leader.image}
                          alt={leader.name}
                          className="w-full h-96 object-cover rounded-2xl shadow-xl"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center mt-8 space-x-4">
              <button
                onClick={() =>
                  setCurrentLeader((prev) =>
                    prev > 0 ? prev - 1 : leadership.length - 1
                  )
                }
                className="p-3 bg-theme-primary text-white rounded-full hover:bg-theme-primary/90 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() =>
                  setCurrentLeader((prev) =>
                    prev < leadership.length - 1 ? prev + 1 : 0
                  )
                }
                className="p-3 bg-theme-primary text-white rounded-full hover:bg-theme-primary/90 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {leadership.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentLeader(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentLeader
                      ? "bg-theme-primary scale-125"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Board */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Board of Trustees
            </h2>
            <p className="text-xl text-gray-600">
              Visionary leaders guiding our educational mission
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {boardMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="text-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 object-cover rounded-full mx-auto mb-6 border-4 border-theme-primary/20"
                  />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-theme-primary font-semibold mb-4">
                    {member.position}
                  </p>
                  <div className="relative">
                    <Quote className="absolute -top-2 -left-2 w-8 h-8 text-theme-primary/20" />
                    <p className="text-gray-600 italic leading-relaxed pl-6">
                      "{member.quote}"
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
