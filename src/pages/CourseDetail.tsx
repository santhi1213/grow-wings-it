import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Clock, Users, Award, CheckCircle, PlayCircle, Download, Calendar } from 'lucide-react';
import { courseCategories, instructors } from '../data/courseData';

const CourseDetail = () => {
  const { courseId } = useParams<{ courseId: string }>();
  
  // Find the course across all categories
  const course = courseCategories
    .flatMap(category => category.courses)
    .find(c => c.id === courseId);

  // Find the instructor
  const instructor = instructors.find(i => i.name === course?.instructor);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Course Not Found</h1>
          <p className="text-muted-foreground mb-6">The course you're looking for doesn't exist.</p>
          <Link to="/courses" className="bg-primary text-primary-foreground px-6 py-3 rounded-lg">
            Browse All Courses
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-accent-light text-accent';
      case 'Intermediate':
        return 'bg-warning-light text-warning';
      case 'Advanced':
        return 'bg-destructive/10 text-destructive';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  // Sample curriculum data (in real app, this would come from API)
  const curriculum = [
    {
      module: 'Module 1: Fundamentals',
      duration: '2 weeks',
      lessons: [
        'Introduction to the Technology',
        'Setting up Development Environment',
        'Basic Concepts and Principles',
        'Hands-on Practice Session'
      ]
    },
    {
      module: 'Module 2: Core Concepts',
      duration: '3 weeks',
      lessons: [
        'Advanced Concepts',
        'Real-world Applications',
        'Best Practices',
        'Project Work'
      ]
    },
    {
      module: 'Module 3: Advanced Topics',
      duration: '4 weeks',
      lessons: [
        'Complex Implementations',
        'Performance Optimization',
        'Security Considerations',
        'Deployment Strategies'
      ]
    },
    {
      module: 'Module 4: Capstone Project',
      duration: '3 weeks',
      lessons: [
        'Project Planning',
        'Implementation Phase',
        'Testing and Debugging',
        'Final Presentation'
      ]
    }
  ];

  const features = [
    'Lifetime access to course materials',
    'Weekly live Q&A sessions',
    'Industry-relevant projects',
    'Certificate of completion',
    'Job placement assistance',
    'Access to alumni network'
  ];

  const prerequisites = [
    'Basic computer knowledge',
    'Willingness to learn',
    'Dedication to practice',
    'No prior experience required'
  ];

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section className="py-4 bg-muted/30">
        <div className="container mx-auto px-4">
          <Link 
            to="/courses" 
            className="inline-flex items-center text-primary hover:text-primary-hover transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Courses
          </Link>
        </div>
      </section>

      {/* Course Header */}
      <section className="py-12 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 animate-fade-in-up">
              <div className="flex items-center gap-4 mb-4">
                <span className={`text-sm px-3 py-1 rounded-full ${getLevelColor(course.level)}`}>
                  {course.level}
                </span>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-warning text-warning" />
                  <span className="text-sm text-muted-foreground">{course.rating} ({course.students} students)</span>
                </div>
              </div>

              <h1 className="text-4xl lg:text-5xl font-poppins font-bold text-foreground mb-6">
                {course.title}
              </h1>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                {course.description}
              </p>

              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>{course.students.toLocaleString()} enrolled</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  <span>Certificate included</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>Flexible schedule</span>
                </div>
              </div>
            </div>

            {/* Enrollment Card */}
            <div className="lg:col-span-1">
              <div className="card-professional sticky top-24 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="aspect-video bg-gradient-card rounded-lg mb-6 flex items-center justify-center">
                  <PlayCircle className="h-16 w-16 text-primary" />
                </div>

                <div className="text-3xl font-bold text-foreground mb-4">
                  {formatPrice(course.price)}
                </div>

                <div className="space-y-3 mb-6">
                  <Link
                    to="/enroll"
                    className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold text-center hover:bg-primary-hover transition-colors block"
                  >
                    Enroll Now
                  </Link>
                  <button className="w-full border border-primary text-primary py-4 rounded-lg font-semibold hover:bg-primary-light transition-colors">
                    Add to Wishlist
                  </button>
                </div>

                <div className="text-sm text-muted-foreground space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    <span>30-day money-back guarantee</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Download className="h-4 w-4 text-accent" />
                    <span>Downloadable resources</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-accent" />
                    <span>Certificate of completion</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              {/* What You'll Learn */}
              <div className="animate-fade-in-up">
                <h2 className="text-3xl font-poppins font-bold text-foreground mb-6">
                  What You'll Learn
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    'Master core concepts and fundamentals',
                    'Build real-world projects from scratch',
                    'Understand industry best practices',
                    'Deploy applications to production',
                    'Optimize for performance and scalability',
                    'Implement security best practices'
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Course Curriculum */}
              <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <h2 className="text-3xl font-poppins font-bold text-foreground mb-6">
                  Course Curriculum
                </h2>
                <div className="space-y-4">
                  {curriculum.map((module, moduleIndex) => (
                    <div key={moduleIndex} className="border border-border rounded-lg">
                      <div className="p-6 bg-muted/30">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-semibold text-foreground">{module.module}</h3>
                          <span className="text-sm text-muted-foreground">{module.duration}</span>
                        </div>
                      </div>
                      <div className="p-6 space-y-3">
                        {module.lessons.map((lesson, lessonIndex) => (
                          <div key={lessonIndex} className="flex items-center gap-3">
                            <PlayCircle className="h-4 w-4 text-primary" />
                            <span className="text-foreground">{lesson}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prerequisites */}
              <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <h2 className="text-3xl font-poppins font-bold text-foreground mb-6">
                  Prerequisites
                </h2>
                <div className="space-y-3">
                  {prerequisites.map((prereq, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent" />
                      <span className="text-foreground">{prereq}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              {/* Instructor Info */}
              {instructor && (
                <div className="card-professional animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Your Instructor</h3>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {instructor.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{instructor.name}</div>
                      <div className="text-sm text-primary">{instructor.title}</div>
                      <div className="text-xs text-muted-foreground">{instructor.company}</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{instructor.bio}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-warning text-warning" />
                      <span>{instructor.rating} rating</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{instructor.studentsCount.toLocaleString()} students</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Course Features */}
              <div className="card-professional animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <h3 className="text-xl font-semibold text-foreground mb-4">This Course Includes</h3>
                <div className="space-y-3">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-accent" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetail;