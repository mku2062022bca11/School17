import React, { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Search,
  Mail,
  Clock,
  Phone,
  Users,
  BookOpen,
  Utensils,
} from "lucide-react";

const FAQ = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const faqCategories = [
    { id: "all", name: "All FAQs", icon: "📋", count: 12 },
    { id: "general", name: "General Info", icon: "🏫", count: 4 },
    { id: "academic", name: "Academics", icon: "📚", count: 3 },
    { id: "admission", name: "Admissions", icon: "🎓", count: 3 },
    { id: "facilities", name: "Facilities", icon: "🏢", count: 2 },
  ];

  const faqs = [
    {
      id: 1,
      category: "general",
      question: "What are the school timings?",
      answer:
        "Our school operates from Monday to Friday with the following timings:\n\n• Pre-Primary (Nursery-UKG): 8:30 AM - 12:30 PM\n• Primary (Class I-V): 8:00 AM - 2:00 PM\n• Middle & Secondary (Class VI-XII): 8:00 AM - 2:30 PM\n\nSaturday is a half-day with timings from 8:00 AM - 12:00 PM for special activities and events. The school remains closed on Sundays and national holidays.",
      icon: Clock,
    },
    {
      id: 2,
      category: "general",
      question: "What is the lunch policy?",
      answer:
        "We follow a comprehensive lunch policy to ensure student nutrition and well-being:\n\n• Students can bring home-packed lunches in proper lunch boxes\n• Our school cafeteria offers fresh, nutritious meals prepared under strict hygiene standards\n• Menu includes vegetarian and non-vegetarian options with balanced nutrition\n• Special dietary requirements and allergies are accommodated with prior notice\n• Junk food, carbonated drinks, and outside food delivery are strictly prohibited\n• Lunch supervisors ensure proper eating habits and cleanliness",
      icon: Utensils,
    },
    {
      id: 3,
      category: "general",
      question: "What are the pickup and drop policies?",
      answer:
        "Student safety is our top priority. Our pickup and drop policies include:\n\n• Designated pickup and drop zones with proper traffic management\n• ID card verification for all persons picking up students\n• Pre-authorized pickup person list maintained for each student\n• School transport available with trained drivers and attendants\n• GPS tracking on all school buses for parent monitoring\n• Staggered dismissal timings to avoid overcrowding\n• Emergency contact protocols for late pickups\n• No student will be released to unauthorized individuals under any circumstance",
      icon: Users,
    },
    {
      id: 4,
      category: "general",
      question: "What is the school uniform policy?",
      answer:
        "Our uniform policy ensures equality and school identity:\n\n**Regular Uniform:**\n• Boys: White shirt, navy blue trousers, school tie, black shoes\n• Girls: White shirt, navy blue skirt/trousers, school tie, black shoes\n\n**Sports Uniform:**\n• House-colored T-shirt, navy blue shorts/track pants, white socks, sports shoes\n\n**Additional Guidelines:**\n• School blazer mandatory during winter months\n• Hair should be neat and tidy; long hair to be tied properly\n• Minimal jewelry allowed; only ear studs for girls\n• Uniform to be purchased from authorized vendors only\n• Name tags compulsory on all uniform items",
      icon: Users,
    },
    {
      id: 5,
      category: "academic",
      question: "How do I access the online student portal?",
      answer:
        'Our comprehensive online portal provides 24/7 access to academic information:\n\n**Login Process:**\n• Visit our official website and click on "Student Portal"\n• Use your unique Student ID and password provided during admission\n• First-time users must reset their password using registered email/mobile\n\n**Portal Features:**\n• Real-time attendance tracking and reports\n• Assignment submissions and homework notifications\n• Exam schedules, results, and progress reports\n• Fee payment history and pending dues\n• Library book status and digital resources\n• School announcements and event updates\n• Direct messaging with teachers and administration\n\n**Technical Support:** Available Monday-Friday, 9 AM - 5 PM',
      icon: BookOpen,
    },
    {
      id: 6,
      category: "academic",
      question: "What is the test and examination schedule?",
      answer:
        "We follow a structured assessment pattern to monitor student progress:\n\n**Assessment Structure:**\n• Periodic Tests: Monthly tests covering recent topics\n• Mid-Term Examinations: September/October covering half-yearly syllabus\n• Final Examinations: February/March covering complete annual syllabus\n• Practical Examinations: For Science, Computer Science, and Arts subjects\n\n**Examination Timeline:**\n• Test dates announced 2 weeks in advance\n• Detailed exam schedule shared 1 month before main exams\n• Make-up exams for genuine absences with medical certificates\n• Results published within 2 weeks of exam completion\n\n**Preparation Support:**\n• Revision classes before all major examinations\n• Study materials and sample papers provided\n• Individual counseling for academically challenged students",
      icon: BookOpen,
    },
    {
      id: 7,
      category: "academic",
      question: "How is student attendance tracked?",
      answer:
        "We maintain comprehensive attendance records using digital systems:\n\n**Attendance System:**\n• Biometric attendance for students Class VI onwards\n• Manual marking for younger students with digital backup\n• Real-time attendance updates on parent app\n• SMS alerts for absences sent to registered mobile numbers\n\n**Attendance Requirements:**\n• Minimum 75% attendance mandatory for exam eligibility\n• Medical certificates required for extended absences\n• Leave applications must be submitted in advance when possible\n• Attendance shortage notices sent to parents monthly\n\n**Monitoring & Support:**\n• Regular counseling for students with poor attendance\n• Parent meetings scheduled for chronic absenteeism\n• Flexible arrangements for students with health issues\n• Academic catch-up support for students returning after long absences",
      icon: Users,
    },
    {
      id: 8,
      category: "facilities",
      question: "How do I get a digital student ID card?",
      answer:
        "Our digital ID card system provides secure identification and access:\n\n**Digital ID Features:**\n• QR code for quick identification and verification\n• RFID chip for library and cafeteria access\n• Student photo, details, and emergency contact information\n• Access control for school premises and facilities\n\n**Application Process:**\n• Submit recent passport-size photograph and required documents\n• Complete biometric registration (for Class VI and above)\n• Processing time: 5-7 working days\n• Collection from school office with parent/guardian signature\n\n**Usage Guidelines:**\n• Must be carried during school hours and all activities\n• Required for library book borrowing and cafeteria purchases\n• Replacement fee of ₹200 for lost or damaged cards\n• Immediately report lost cards to prevent misuse\n\n**Digital Backup:** All ID information accessible through student portal",
      icon: Users,
    },
    {
      id: 9,
      category: "facilities",
      question: "What are the available transport routes?",
      answer:
        "Our school transport network covers major areas of the city with safe and reliable service:\n\n**Available Routes:**\n• Route 1: North Zone - Covering Sector 1-15\n• Route 2: South Zone - Covering Sector 16-30\n• Route 3: East Zone - Covering Industrial Area and surroundings\n• Route 4: West Zone - Covering New Development Areas\n• Route 5: Central Zone - Covering City Center and nearby localities\n\n**Transport Features:**\n• GPS-enabled buses with real-time tracking\n• Trained drivers with clean driving records\n• Female attendants for younger students\n• First aid facilities and emergency communication\n• CCTV surveillance for safety monitoring\n• Regular maintenance and safety inspections\n\n**Registration:**\n• Annual transport fee payment required\n• Route changes subject to availability\n• Monthly passes available for temporary users\n• Pick-up and drop timings shared at registration",
      icon: Users,
    },
    {
      id: 10,
      category: "admission",
      question: "What documents are required for admission?",
      answer:
        "The required documents vary by class level. Here's a comprehensive list:\n\n**For All Classes:**\n• Birth Certificate (original + 2 copies)\n• Recent passport-size photographs (6 copies)\n• Address proof (Electricity bill/Aadhaar card)\n• Medical fitness certificate from registered doctor\n• Aadhaar card copy (if available)\n\n**For Transfer Students (Class I onwards):**\n• Transfer Certificate from previous school\n• Progress report/Mark sheets from last attended class\n• Character certificate from previous institution\n• Migration certificate (for inter-state transfers)\n\n**Additional Requirements:**\n• Parent/Guardian ID proof and photographs\n• Income certificate (for scholarship applications)\n• Caste certificate (if applicable for reservations)\n• Disability certificate (if applicable)\n\n**Document Verification:**\n• All original documents must be presented during admission\n• Photocopies should be attested by a Gazetted Officer\n• Documents in regional languages require certified translations",
      icon: BookOpen,
    },
    {
      id: 11,
      category: "admission",
      question: "What is the fee structure and payment process?",
      answer:
        "Our transparent fee structure ensures quality education at competitive rates:\n\n**Fee Components:**\n• Admission Fee: One-time payment (₹5,000 - ₹15,000 based on class)\n• Tuition Fee: Monthly payment (₹8,000 - ₹18,000 based on class)\n• Development Fee: Annual payment (₹2,000 - ₹8,000)\n• Activity Fee: Annual payment covering sports, arts, and extracurricular\n• Transport Fee: Optional (₹3,000 - ₹4,000 per month)\n\n**Payment Methods:**\n• Online payment through school portal (preferred)\n• Bank transfer to school account\n• Cheque payments accepted at school office\n• Cash payments for amounts below ₹10,000 only\n\n**Payment Schedule:**\n• Annual payment: 5% discount on tuition fee\n• Quarterly payment: 2% discount available\n• Monthly payment: Due by 10th of each month\n• Late payment penalty: ₹100 per day after due date\n\n**Scholarship Information:**\n• Merit-based scholarships up to 50% fee waiver\n• Need-based financial assistance available\n• Sports and arts excellence scholarships",
      icon: BookOpen,
    },
    {
      id: 12,
      category: "admission",
      question: "What celebration and event rules should parents know?",
      answer:
        "We celebrate various festivals and events throughout the year with specific guidelines:\n\n**Celebration Policy:**\n• Birthday celebrations allowed with prior permission from class teacher\n• Only homemade or school-approved snacks permitted\n• No expensive gifts or party favors to maintain equality\n• Celebration time limited to 15 minutes during lunch break\n\n**Annual Events:**\n• Sports Day: November (mandatory participation for all students)\n• Cultural Festival: December (showcasing various talents)\n• Science Exhibition: February (innovative project displays)\n• Annual Day: March (grand celebration with performances)\n• Graduation Ceremony: April (for outgoing students)\n\n**Event Guidelines:**\n• Parent volunteers welcome for event organization\n• Dress code specifications communicated in advance\n• Photography/videography only in designated areas\n• No personal gifts to teachers or staff members\n• All events designed to be inclusive and enjoyable for everyone\n\n**Special Occasions:**\n• Festival celebrations promote cultural understanding\n• Community service events throughout the year\n• Inter-house competitions foster healthy competition",
      icon: Users,
    },
  ];

  const filteredFAQs = faqs.filter((faq) => {
    const matchesCategory =
      selectedCategory === "all" || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFAQ = (id) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  return (
    <div className="pt-20">
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-br from-theme-primary/10 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Quick Help</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Find answers to frequently asked questions about QB365 School
            Academy. Can't find what you're looking for? Contact our support
            team for personalized assistance.
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search frequently asked questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-theme-primary focus:border-transparent text-lg"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex justify-center">
            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex space-x-2 pb-4">
                {faqCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex-shrink-0 flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 font-medium ${
                      selectedCategory === category.id
                        ? "bg-theme-primary text-white shadow-lg"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <span className="text-lg">{category.icon}</span>
                    <span>{category.name}</span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        selectedCategory === category.id
                          ? "bg-white/20"
                          : "bg-gray-200"
                      }`}
                    >
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                No FAQs Found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search terms or select a different category.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-xl"
                >
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="w-12 h-12 bg-theme-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <faq.icon className="w-6 h-6 text-theme-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-1">
                          {faq.question}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              faq.category === "general"
                                ? "bg-blue-100 text-blue-700"
                                : faq.category === "academic"
                                ? "bg-green-100 text-green-700"
                                : faq.category === "admission"
                                ? "bg-purple-100 text-purple-700"
                                : "bg-orange-100 text-orange-700"
                            }`}
                          >
                            {
                              faqCategories.find(
                                (cat) => cat.id === faq.category
                              )?.name
                            }
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="ml-4">
                      {expandedFAQ === faq.id ? (
                        <ChevronUp className="w-6 h-6 text-theme-primary" />
                      ) : (
                        <ChevronDown className="w-6 h-6 text-gray-400" />
                      )}
                    </div>
                  </button>

                  {expandedFAQ === faq.id && (
                    <div className="px-6 pb-6">
                      <div className="pl-16 pr-10">
                        <div className="border-t border-gray-200 pt-6">
                          <div className="prose prose-gray max-w-none">
                            {faq.answer.split("\n").map((paragraph, pIndex) => {
                              if (paragraph.trim() === "")
                                return <br key={pIndex} />;

                              if (
                                paragraph.startsWith("**") &&
                                paragraph.endsWith("**")
                              ) {
                                return (
                                  <h4
                                    key={pIndex}
                                    className="font-bold text-gray-900 mt-4 mb-2"
                                  >
                                    {paragraph.slice(2, -2)}
                                  </h4>
                                );
                              }

                              if (paragraph.startsWith("•")) {
                                return (
                                  <div
                                    key={pIndex}
                                    className="flex items-start space-x-2 mb-2"
                                  >
                                    <div className="w-2 h-2 bg-theme-primary rounded-full mt-2 flex-shrink-0"></div>
                                    <span className="text-gray-700 leading-relaxed">
                                      {paragraph.slice(1).trim()}
                                    </span>
                                  </div>
                                );
                              }

                              return (
                                <p
                                  key={pIndex}
                                  className="text-gray-700 leading-relaxed mb-3"
                                >
                                  {paragraph}
                                </p>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Support Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-theme-primary/5 to-theme-secondary/5 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Still Have Questions?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Our friendly support team is here to help you with any questions
              not covered in our FAQ section.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-theme-primary text-white rounded-full font-semibold hover:bg-theme-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                Contact Support Team
              </button>
              <button className="px-8 py-4 bg-white text-theme-primary rounded-full font-semibold border-2 border-theme-primary hover:bg-theme-primary hover:text-white transition-all duration-300">
                Schedule a Call
              </button>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>support@greenfieldscholars.edu</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Mon-Fri 9 AM - 5 PM</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
