import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, BookOpen, Target, CheckCircle, Star, Play, Calendar, Clock } from 'lucide-react';
import { courseCategories, partnerCompanies } from '../data/courseData';
import heroImage from '../assets/hero-image.jpg';

const Index = () => {
  const stats = [
    { label: 'Students Trained', value: '50,000+', icon: Users },
    { label: 'Industry Experts', value: '200+', icon: Award },
    { label: 'Course Completion Rate', value: '95%', icon: Target },
    { label: 'Average Rating', value: '4.8/5', icon: Star }
  ];

  const features = [
    { 
      icon: BookOpen, 
      title: 'Industry-Relevant Curriculum', 
      description: 'Courses designed with input from leading tech companies and updated regularly'
    },
    { 
      icon: Users, 
      title: 'Expert Instructors', 
      description: 'Learn from professionals working at top startups and mid-tier companies'
    },
    { 
      icon: Award, 
      title: 'Certification Programs', 
      description: 'Get industry-recognized certificates to boost your career prospects'
    },
    { 
      icon: Target, 
      title: '100% Job Assistance', 
      description: 'Dedicated placement support with our 500+ hiring partner network'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero py-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-5xl lg:text-6xl font-poppins font-bold text-foreground mb-6 leading-tight">
                Master <span className="text-gradient">Technology Skills</span> for Tomorrow's Jobs
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Transform your career with industry-leading courses in AI/ML, Full Stack Development, 
                Cloud Infrastructure, and Programming. Learn from experts and get guaranteed job assistance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/courses" className="btn-hero">
                  Explore Courses
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link to="/about" className="btn-outline-primary">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Link>
              </div>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <stat.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Professional training environment" 
                className="rounded-xl shadow-strong hover-lift"
              />
              <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-foreground mb-4">
              Choose Your Learning Path
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive courses designed to take you from beginner to job-ready professional
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {courseCategories.map((category, index) => (
              <Link
                key={category.id}
                to={`/courses/${category.id}`}
                className="card-course group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-primary-light rounded-lg">
                    <div className="h-8 w-8 text-primary">
                      {/* Icon placeholder - will be replaced with actual icon */}
                      <BookOpen className="h-8 w-8" />
                    </div>
                  </div>
                  <span className="text-sm bg-accent-light text-accent px-3 py-1 rounded-full">
                    {category.courses.length} Courses
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {category.description}
                </p>
                <div className="flex items-center text-primary font-medium">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-foreground mb-4">
              Why Choose TechLearn Pro?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We provide more than just courses - we provide a complete career transformation experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="card-professional text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-4 bg-primary-light rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-foreground mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-muted-foreground">
              Real stories from our successful graduates
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                role: 'ML Engineer at DataTech',
                story: 'Transitioned from non-tech background to ML engineer in 8 months. The hands-on projects made all the difference.',
                rating: 5,
                course: 'AI/ML Specialization'
              },
              {
                name: 'Rohit Kumar',
                role: 'Full Stack Developer at StartupXYZ',
                story: 'Landed my dream job with 40% salary hike after completing the MERN stack course. Amazing instructors!',
                rating: 5,
                course: 'Full Stack Development'
              },
              {
                name: 'Ananya Patel',
                role: 'Cloud Architect at TechCorp',
                story: 'Got AWS certified and promoted to architect role. The practical labs were incredibly valuable.',
                rating: 5,
                course: 'Cloud Infrastructure'
              }
            ].map((story, index) => (
              <div key={index} className="card-professional animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(story.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">"{story.story}"</p>
                <div className="border-t border-border pt-4">
                  <div className="font-semibold text-foreground">{story.name}</div>
                  <div className="text-sm text-primary">{story.role}</div>
                  <div className="text-xs text-muted-foreground mt-1">{story.course}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Companies */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-poppins font-bold text-foreground mb-4">
              Trusted by Leading Companies
            </h2>
            <p className="text-muted-foreground">
              Our graduates work at these amazing companies
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {partnerCompanies.slice(0, 8).map((company, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-lg shadow-soft hover:shadow-medium transition-all text-center"
              >
                <div className="h-12 flex items-center justify-center mb-2">
                  <span className="font-semibold text-foreground">{company.name}</span>
                </div>
                <span className="text-xs text-muted-foreground">{company.type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-poppins font-bold text-white mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of successful graduates who have transformed their careers with TechLearn Pro
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/enroll" 
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-colors inline-flex items-center justify-center"
            >
              Start Learning Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link 
              to="/contact" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors"
            >
              Talk to Counselor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;