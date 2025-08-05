import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  Users,
  Briefcase,
  Newspaper,
  User,
  MessageSquare,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: "", email: "", message: "" });
      alert("Thank you for your message! We will get back to you soon.");
    }, 2000);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Our Location",
      details: [
        "123 Education Street",
        "Knowledge City, State 560001",
        "Near City Library",
      ],
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Phone,
      title: "Phone Numbers",
      details: [
        "Main Office: +91 98765 43210",
        "Admissions: +91 98765 43211",
        "Emergency: +91 98765 43212",
      ],
      color: "from-green-500 to-green-600",
    },
    {
      icon: Mail,
      title: "Email Addresses",
      details: [
        "info@greenfieldscholars.edu",
        "admissions@greenfieldscholars.edu",
        "principal@greenfieldscholars.edu",
      ],
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: [
        "Monday - Friday: 8:00 AM - 4:00 PM",
        "Saturday: 9:00 AM - 1:00 PM",
        "Sunday: Closed",
      ],
      color: "from-orange-500 to-orange-600",
    },
  ];

  const inquiryTypes = [
    {
      icon: User,
      title: "Admissions",
      description:
        "Information about enrollment, application process, and requirements",
      email: "admissions@greenfieldscholars.edu",
      phone: "+91 98765 43211",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Briefcase,
      title: "Career Opportunities",
      description:
        "Teaching positions, staff recruitment, and job applications",
      email: "careers@greenfieldscholars.edu",
      phone: "+91 98765 43213",
      color: "from-green-500 to-green-600",
    },
    {
      icon: Newspaper,
      title: "Media & Press",
      description:
        "Press releases, media inquiries, and partnership opportunities",
      email: "media@greenfieldscholars.edu",
      phone: "+91 98765 43214",
      color: "from-purple-500 to-purple-600",
    },
  ];

  return (
    <div className="pt-20">
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-br from-theme-primary/10 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're here to help and answer any questions you might have. We look
            forward to hearing from you and will respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="text-center group">
                <div
                  className={`w-20 h-20 bg-gradient-to-br ${info.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <info.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {info.title}
                </h3>
                <div className="space-y-2">
                  {info.details.map((detail, detailIndex) => (
                    <p
                      key={detailIndex}
                      className="text-gray-600 leading-relaxed"
                    >
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Send us a Message
              </h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and our team will get back to you within
                24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-transparent transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-transparent transition-colors"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-transparent transition-colors resize-none"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-theme-primary to-theme-secondary text-white py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:transform-none flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Google Maps */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="p-8 pb-0">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Find Us Here
                </h2>
                <p className="text-gray-600 mb-6">
                  Visit our beautiful campus located in the heart of the city,
                  easily accessible by public transport.
                </p>
              </div>

              <div className="h-96 bg-gray-200 relative">
                {/* Google Maps Embed Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-theme-primary/20 to-theme-secondary/20">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-theme-primary mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Interactive Map
                    </h3>
                    <p className="text-gray-600">
                      123 Education Street, Knowledge City
                    </p>
                    <button className="mt-4 px-6 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary/90 transition-colors">
                      Get Directions
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gray-50">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Landmark: Near City Library</span>
                  <span>Parking Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Specific Inquiries
            </h2>
            <p className="text-xl text-gray-600">
              Get in touch with the right department for faster assistance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {inquiryTypes.map((inquiry, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-2 group"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${inquiry.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <inquiry.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {inquiry.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {inquiry.description}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-4 h-4 text-theme-primary" />
                    <a
                      href={`mailto:${inquiry.email}`}
                      className="text-theme-primary hover:underline"
                    >
                      {inquiry.email}
                    </a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-theme-primary" />
                    <a
                      href={`tel:${inquiry.phone}`}
                      className="text-theme-primary hover:underline"
                    >
                      {inquiry.phone}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chatbot Widget Mockup */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  24/7 Virtual Assistant
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Need quick answers? Our AI-powered chatbot is available round
                  the clock to help you with common questions about admissions,
                  academics, events, and more.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700">
                      Instant responses to common questions
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700">
                      Available 24/7 for your convenience
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700">
                      Seamless handoff to human agents when needed
                    </span>
                  </div>
                </div>

                <button className="bg-gradient-to-r from-theme-primary to-theme-secondary text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
                  <MessageCircle className="w-5 h-5" />
                  <span>Start Chat</span>
                </button>
              </div>

              <div className="relative">
                {/* Chatbot Interface Mockup */}
                <div className="bg-gradient-to-br from-theme-primary/5 to-theme-secondary/5 rounded-2xl p-6 border border-gray-200">
                  <div className="bg-white rounded-xl shadow-md overflow-hidden">
                    {/* Chat Header */}
                    <div className="bg-gradient-to-r from-theme-primary to-theme-secondary text-white p-4 flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold">GreenField Assistant</h4>
                        <p className="text-sm opacity-90">Online now</p>
                      </div>
                    </div>

                    {/* Chat Messages */}
                    <div className="p-4 space-y-4 h-64 overflow-y-auto">
                      <div className="flex space-x-2">
                        <div className="w-8 h-8 bg-theme-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <MessageCircle className="w-4 h-4 text-theme-primary" />
                        </div>
                        <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                          <p className="text-sm">
                            Hello! I'm here to help. What would you like to know
                            about QB365 School Academy?
                          </p>
                        </div>
                      </div>

                      <div className="flex space-x-2 justify-end">
                        <div className="bg-theme-primary text-white rounded-lg p-3 max-w-xs">
                          <p className="text-sm">
                            What are your admission requirements?
                          </p>
                        </div>
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-gray-600" />
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <div className="w-8 h-8 bg-theme-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <MessageCircle className="w-4 h-4 text-theme-primary" />
                        </div>
                        <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                          <p className="text-sm">
                            Our admission requirements vary by grade level. For
                            Pre-Primary (Nursery-UKG), we require
                            age-appropriate documents and a simple assessment...
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Chat Input */}
                    <div className="border-t border-gray-200 p-4">
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          placeholder="Type your message..."
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-theme-primary"
                        />
                        <button className="px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary/90 transition-colors">
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
