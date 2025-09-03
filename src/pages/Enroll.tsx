import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Calendar, Clock, Users, Award, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { courseCategories } from '../data/courseData';

const Enroll = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    experience: '',
    learningGoal: '',
    preferredSchedule: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, this would submit to an API
    alert('Enrollment request submitted! Our team will contact you within 24 hours.');
  };

  const benefits = [
    {
      icon: Award,
      title: 'Industry Certification',
      description: 'Get recognized certificates to boost your career prospects'
    },
    {
      icon: Users,
      title: '100% Job Assistance',
      description: 'Dedicated placement support with our 500+ hiring partners'
    },
    {
      icon: Calendar,
      title: 'Flexible Learning',
      description: 'Learn at your own pace with weekend and evening batches'
    },
    {
      icon: Clock,
      title: 'Lifetime Access',
      description: 'Access course materials and updates for lifetime'
    }
  ];

  const enrollmentSteps = [
    {
      step: '1',
      title: 'Choose Your Course',
      description: 'Select the course that matches your career goals'
    },
    {
      step: '2',
      title: 'Submit Application',
      description: 'Fill out the enrollment form with your details'
    },
    {
      step: '3',
      title: 'Counselor Call',
      description: 'Get a personalized consultation call within 24 hours'
    },
    {
      step: '4',
      title: 'Start Learning',
      description: 'Begin your journey to a successful tech career'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="text-center animate-fade-in-up">
            <h1 className="text-5xl font-poppins font-bold text-foreground mb-6">
              Start Your <span className="text-gradient">Tech Career</span> Today
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Take the first step towards your dream career in technology. 
              Join thousands of successful graduates who transformed their lives with TechLearn Pro.
            </p>
            <div className="inline-flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-accent" />
                <span>No upfront payment</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-accent" />
                <span>Free career counseling</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-accent" />
                <span>Job guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enrollment Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-foreground mb-4">
              Simple Enrollment Process
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Getting started is easy - just follow these 4 simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {enrollmentSteps.map((step, index) => (
              <div 
                key={index} 
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold mb-4">
                    {step.step}
                  </div>
                  {index < enrollmentSteps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-border -translate-y-1/2"></div>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enrollment Form */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Form */}
            <div className="animate-fade-in-up">
              <div className="card-professional">
                <h2 className="text-3xl font-poppins font-bold text-foreground mb-6">
                  Enroll Now
                </h2>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and our career counselor will contact you within 24 hours 
                  to discuss your learning path and answer any questions.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Course Category *
                    </label>
                    <select
                      name="category"
                      required
                      value={selectedCategory}
                      onChange={(e) => {
                        setSelectedCategory(e.target.value);
                        setSelectedCourse(''); // Reset course selection
                      }}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    >
                      <option value="">Select a category</option>
                      {courseCategories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {selectedCategory && (
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Specific Course
                      </label>
                      <select
                        name="course"
                        value={selectedCourse}
                        onChange={(e) => setSelectedCourse(e.target.value)}
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      >
                        <option value="">Select a course (optional)</option>
                        {courseCategories
                          .find(cat => cat.id === selectedCategory)
                          ?.courses.map((course) => (
                            <option key={course.id} value={course.id}>
                              {course.title}
                            </option>
                          ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Current Experience Level
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    >
                      <option value="">Select your experience level</option>
                      <option value="beginner">Complete Beginner</option>
                      <option value="some-experience">Some Experience</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Learning Goal
                    </label>
                    <textarea
                      name="learningGoal"
                      value={formData.learningGoal}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      placeholder="Tell us about your career goals and what you hope to achieve..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Preferred Schedule
                    </label>
                    <select
                      name="preferredSchedule"
                      value={formData.preferredSchedule}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    >
                      <option value="">Select preferred schedule</option>
                      <option value="weekdays">Weekday Evenings</option>
                      <option value="weekends">Weekends</option>
                      <option value="flexible">Flexible</option>
                      <option value="full-time">Full-time (Weekdays)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold hover:bg-primary-hover transition-colors flex items-center justify-center"
                  >
                    Submit Enrollment Request
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </button>

                  <p className="text-sm text-muted-foreground text-center">
                    By submitting this form, you agree to our terms of service and privacy policy.
                  </p>
                </form>
              </div>
            </div>

            {/* Benefits & Contact Info */}
            <div className="space-y-8">
              {/* Why Choose Us */}
              <div className="card-professional animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <h3 className="text-2xl font-poppins font-bold text-foreground mb-6">
                  Why Choose TechLearn Pro?
                </h3>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="p-2 bg-primary-light rounded-lg flex-shrink-0">
                        <benefit.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{benefit.title}</h4>
                        <p className="text-sm text-muted-foreground">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Information */}
              <div className="card-professional animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Need Help? Contact Us
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <div>
                      <div className="font-medium text-foreground">+91 98765 43210</div>
                      <div className="text-sm text-muted-foreground">Mon-Fri, 9 AM - 7 PM</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <div>
                      <div className="font-medium text-foreground">admissions@techlearnpro.com</div>
                      <div className="text-sm text-muted-foreground">We'll respond within 4 hours</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <div className="font-medium text-foreground">Multiple Locations</div>
                      <div className="text-sm text-muted-foreground">Mumbai, Delhi, Bangalore, Pune</div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-border">
                  <Link
                    to="/contact"
                    className="w-full bg-secondary text-secondary-foreground py-3 rounded-lg font-medium text-center hover:bg-secondary/90 transition-colors block"
                  >
                    Schedule a Call
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Enroll;