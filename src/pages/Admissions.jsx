import React, { useState } from 'react';
import { Check, Calendar, FileText, Award, CreditCard, ChevronDown, ChevronUp, ArrowRight, Users, BookOpen, Trophy } from 'lucide-react';

const Admissions = () => {
  const [selectedClass, setSelectedClass] = useState('nursery');
  const [currentStep, setCurrentStep] = useState(0);

  const admissionSteps = [
    {
      id: 1,
      title: 'Application Form',
      description: 'Fill out the online application form with all required details',
      color: 'from-blue-500 to-blue-600',
      icon: FileText,
      status: 'completed'
    },
    {
      id: 2,
      title: 'Document Submission',
      description: 'Submit all necessary documents for verification',
      color: 'from-green-500 to-green-600', 
      icon: Check,
      status: 'current'
    },
    {
      id: 3,
      title: 'Assessment & Interview',
      description: 'Attend the assessment session and parent interview',
      color: 'from-purple-500 to-purple-600',
      icon: Users,
      status: 'pending'
    },
    {
      id: 4,
      title: 'Merit List & Selection',
      description: 'Check your name in the merit list and selection results',
      color: 'from-orange-500 to-orange-600',
      icon: Trophy,
      status: 'pending'
    },
    {
      id: 5,
      title: 'Fee Payment & Admission',
      description: 'Complete fee payment and secure your admission',
      color: 'from-red-500 to-red-600',
      icon: CreditCard,
      status: 'pending'
    }
  ];

  const admissionCriteria = {
    nursery: {
      age: '3-4 years',
      requirements: ['Birth Certificate', 'Passport Size Photos', 'Address Proof', 'Medical Certificate'],
      process: 'Informal interaction with child and parents'
    },
    lkg: {
      age: '4-5 years', 
      requirements: ['Birth Certificate', 'Previous School TC (if applicable)', 'Passport Size Photos', 'Address Proof', 'Medical Certificate'],
      process: 'Simple assessment and parent interaction'
    },
    ukg: {
      age: '5-6 years',
      requirements: ['Birth Certificate', 'Previous School TC (if applicable)', 'Progress Report', 'Passport Size Photos', 'Address Proof', 'Medical Certificate'],
      process: 'Basic assessment and parent interaction'
    },
    primary: {
      age: '6-11 years',
      requirements: ['Birth Certificate', 'Previous School TC', 'Progress Report/Mark Sheets', 'Passport Size Photos', 'Address Proof', 'Transfer Certificate'],
      process: 'Written assessment in core subjects and parent interview'
    },
    middle: {
      age: '11-14 years',
      requirements: ['Birth Certificate', 'Previous School TC', 'Mark Sheets (Last 2 years)', 'Passport Size Photos', 'Address Proof', 'Character Certificate'],
      process: 'Comprehensive written test and parent interview'
    },
    secondary: {
      age: '14-16 years',
      requirements: ['Birth Certificate', 'Previous School TC', 'Mark Sheets (Class VIII onwards)', 'Passport Size Photos', 'Address Proof', 'Character Certificate'],
      process: 'Detailed assessment in core subjects and counseling session'
    },
    senior: {
      age: '16-18 years',
      requirements: ['Birth Certificate', 'Class X Mark Sheet', 'Previous School TC', 'Passport Size Photos', 'Address Proof', 'Character Certificate', 'Migration Certificate'],
      process: 'Stream-specific assessment and career counseling'
    }
  };

  const scholarshipOptions = [
    {
      name: 'Academic Excellence Scholarship',
      description: 'For students with outstanding academic performance',
      coverage: 'Up to 50% fee waiver',
      criteria: '95%+ marks in previous class',
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Sports Scholarship',
      description: 'For students excelling in sports and athletics',
      coverage: 'Up to 30% fee waiver',
      criteria: 'State/National level participation',
      color: 'from-green-500 to-green-600'
    },
    {
      name: 'Arts & Cultural Scholarship',
      description: 'For students with exceptional artistic talents',
      coverage: 'Up to 25% fee waiver', 
      criteria: 'Proven excellence in arts/music/dance',
      color: 'from-purple-500 to-purple-600'
    },
    {
      name: 'Need-based Scholarship',
      description: 'For economically disadvantaged families',
      coverage: 'Up to 40% fee waiver',
      criteria: 'Income certificate and merit basis',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const feeStructure = {
    nursery: {
      admission: '₹5,000',
      tuition: '₹8,000/month',
      development: '₹2,000/year',
      transport: '₹3,000/month',
      total: '₹1,06,000/year'
    },
    lkg: {
      admission: '₹5,000',
      tuition: '₹8,500/month',
      development: '₹2,500/year',
      transport: '₹3,000/month',
      total: '₹1,12,500/year'
    },
    ukg: {
      admission: '₹5,000',
      tuition: '₹9,000/month',
      development: '₹3,000/year',
      transport: '₹3,000/month',
      total: '₹1,17,000/year'
    },
    primary: {
      admission: '₹7,500',
      tuition: '₹10,000/month',
      development: '₹4,000/year',
      transport: '₹3,500/month',
      total: '₹1,35,500/year'
    },
    middle: {
      admission: '₹10,000',
      tuition: '₹12,000/month',
      development: '₹5,000/year',
      transport: '₹3,500/month',
      total: '₹1,61,000/year'
    },
    secondary: {
      admission: '₹12,500',
      tuition: '₹15,000/month',
      development: '₹6,000/year',
      transport: '₹4,000/month',
      total: '₹1,95,500/year'
    },
    senior: {
      admission: '₹15,000',
      tuition: '₹18,000/month',
      development: '₹8,000/year',
      transport: '₹4,000/month',
      total: '₹2,39,000/year'
    }
  };

  const classOptions = [
    { id: 'nursery', label: 'Nursery', level: 'Pre-Primary' },
    { id: 'lkg', label: 'LKG', level: 'Pre-Primary' },
    { id: 'ukg', label: 'UKG', level: 'Pre-Primary' },
    { id: 'primary', label: 'Class I-V', level: 'Primary' },
    { id: 'middle', label: 'Class VI-VIII', level: 'Middle School' },
    { id: 'secondary', label: 'Class IX-X', level: 'Secondary' },
    { id: 'senior', label: 'Class XI-XII', level: 'Senior Secondary' }
  ];

  return (
    <div className="pt-20">
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-br from-theme-primary/10 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Join Us</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Begin your child's journey towards excellence. Our admission process is designed to welcome 
            students who are eager to learn, grow, and contribute to our vibrant academic community.
          </p>
          <div className="mt-8 inline-flex items-center space-x-2 bg-theme-primary/10 text-theme-primary px-6 py-3 rounded-full font-medium">
            <Calendar className="w-5 h-5" />
            <span>Admissions Open for Academic Year 2024-25</span>
          </div>
        </div>
      </section>

      {/* Admission Journey Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Your Admission Journey</h2>
            <p className="text-xl text-gray-600">Follow these simple steps to secure your child's admission</p>
          </div>

          <div className="relative">
            {/* Progress Line */}
            <div className="absolute top-8 left-0 right-0 h-1 bg-gray-200 rounded-full hidden lg:block">
              <div 
                className="h-full bg-theme-primary rounded-full transition-all duration-500"
                style={{ width: `${(currentStep / (admissionSteps.length - 1)) * 100}%` }}
              ></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {admissionSteps.map((step, index) => (
                <div key={step.id} className="relative">
                  <div className="text-center">
                    <div 
                      className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${
                        index <= currentStep 
                          ? `bg-gradient-to-br ${step.color} text-white shadow-lg` 
                          : 'bg-gray-200 text-gray-400'
                      }`}
                    >
                      <step.icon className="w-8 h-8" />
                    </div>
                    <h3 className={`text-lg font-bold mb-2 ${index <= currentStep ? 'text-gray-900' : 'text-gray-500'}`}>
                      {step.title}
                    </h3>
                    <p className={`text-sm leading-relaxed ${index <= currentStep ? 'text-gray-600' : 'text-gray-400'}`}>
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className="px-6 py-2 bg-gray-200 text-gray-600 rounded-lg disabled:opacity-50 hover:bg-gray-300 transition-colors"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentStep(Math.min(admissionSteps.length - 1, currentStep + 1))}
                  disabled={currentStep === admissionSteps.length - 1}
                  className="px-6 py-2 bg-theme-primary text-white rounded-lg disabled:opacity-50 hover:bg-theme-primary/90 transition-colors"
                >
                  Next Step
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Criteria */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Admission Criteria by Class</h2>
            <p className="text-xl text-gray-600">Requirements and process for different grade levels</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Class Selection */}
            <div className="lg:col-span-1">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Select Class Level</h3>
              <div className="space-y-2">
                {classOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setSelectedClass(option.id)}
                    className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                      selectedClass === option.id
                        ? 'border-theme-primary bg-theme-primary/5 text-theme-primary'
                        : 'border-gray-200 bg-white hover:border-theme-primary/30'
                    }`}
                  >
                    <div className="font-semibold">{option.label}</div>
                    <div className="text-sm opacity-75">{option.level}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Class Details */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  {classOptions.find(c => c.id === selectedClass)?.label} - Requirements
                </h3>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Age Requirement:</h4>
                    <p className="text-lg text-theme-primary font-medium">
                      {admissionCriteria[selectedClass].age}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Required Documents:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {admissionCriteria[selectedClass].requirements.map((req, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Check className="w-4 h-4 text-green-500" />
                          <span className="text-gray-600">{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Assessment Process:</h4>
                    <p className="text-gray-600 leading-relaxed">
                      {admissionCriteria[selectedClass].process}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarship Options */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Scholarship Opportunities</h2>
            <p className="text-xl text-gray-600">Supporting talented students with financial assistance</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {scholarshipOptions.map((scholarship, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                <div className={`w-16 h-16 bg-gradient-to-br ${scholarship.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <Award className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{scholarship.name}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{scholarship.description}</p>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Coverage:</span>
                    <span className="text-theme-primary font-bold">{scholarship.coverage}</span>
                  </div>
                  <div>
                    <span className="text-gray-700 font-medium">Criteria:</span>
                    <p className="text-gray-600 text-sm mt-1">{scholarship.criteria}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Fee Structure</h2>
            <p className="text-xl text-gray-600">Transparent and competitive fee structure for all classes</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {/* Class Tabs */}
            <div className="border-b border-gray-200">
              <div className="flex overflow-x-auto scrollbar-hide">
                {classOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setSelectedClass(option.id)}
                    className={`flex-shrink-0 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                      selectedClass === option.id
                        ? 'border-theme-primary text-theme-primary bg-theme-primary/5'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Fee Details */}
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center p-6 bg-blue-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">Admission Fee</h4>
                  <p className="text-2xl font-bold text-blue-600">{feeStructure[selectedClass].admission}</p>
                  <p className="text-xs text-gray-500 mt-1">One-time payment</p>
                </div>
                
                <div className="text-center p-6 bg-green-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">Monthly Tuition</h4>
                  <p className="text-2xl font-bold text-green-600">{feeStructure[selectedClass].tuition}</p>
                  <p className="text-xs text-gray-500 mt-1">Per month</p>
                </div>
                
                <div className="text-center p-6 bg-purple-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">Development Fee</h4>
                  <p className="text-2xl font-bold text-purple-600">{feeStructure[selectedClass].development}</p>
                  <p className="text-xs text-gray-500 mt-1">Annual</p>
                </div>
                
                <div className="text-center p-6 bg-orange-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">Transport Fee</h4>
                  <p className="text-2xl font-bold text-orange-600">{feeStructure[selectedClass].transport}</p>
                  <p className="text-xs text-gray-500 mt-1">Optional per month</p>
                </div>
              </div>

              <div className="mt-8 text-center">
                <div className="inline-block p-6 bg-gradient-to-br from-theme-primary to-theme-secondary text-white rounded-2xl">
                  <h4 className="text-lg font-semibold mb-2">Total Annual Fee</h4>
                  <p className="text-3xl font-bold">{feeStructure[selectedClass].total}</p>
                  <p className="text-sm opacity-90 mt-1">Including all mandatory fees</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apply Now CTA */}
      <section className="py-20 bg-gradient-to-br from-theme-primary to-theme-secondary ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl text-black font-bold mb-6">Ready to Join Our Family?</h2>
            <p className="text-xl mb-8 text-gray-600 opacity-90 leading-relaxed">
              Take the first step towards your child's bright future. Our admissions team is here to guide you through every step of the process.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button className="group px-8 py-4 bg-white text-theme-primary rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2">
                <span>Apply Online Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group px-8 py-4 bg-white text-theme-primary rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2">
                <span>Schedule Campus Visit</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm opacity-90">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Application Deadline: March 31, 2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>Limited Seats Available</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;