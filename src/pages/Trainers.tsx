import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Users, Award, MapPin, Linkedin, BookOpen, Calendar } from 'lucide-react';
import { instructors } from '../data/courseData';

const Trainers = () => {
  const achievements = [
    { label: 'Expert Instructors', value: '200+', icon: Users },
    { label: 'Years of Experience', value: '1500+', icon: Award },
    { label: 'Students Trained', value: '50,000+', icon: BookOpen },
    { label: 'Course Completion Rate', value: '95%', icon: Star }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="text-center animate-fade-in-up">
            <h1 className="text-5xl font-poppins font-bold text-foreground mb-6">
              Learn from <span className="text-gradient">Industry Experts</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              Our instructors are seasoned professionals working at leading startups and 
              established companies. They bring real-world experience and practical 
              insights directly to your learning journey.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {achievements.map((achievement, index) => (
                <div 
                  key={index} 
                  className="text-center animate-slide-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <achievement.icon className="h-10 w-10 text-primary mx-auto mb-3" />
                  <div className="text-3xl font-bold text-foreground mb-1">{achievement.value}</div>
                  <div className="text-sm text-muted-foreground">{achievement.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Learn From Our Experts */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-foreground mb-4">
              Why Learn from Our Experts?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our instructors don't just teach theory—they share what actually works in the industry
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'Industry Experience',
                description: 'All instructors have 5+ years of hands-on experience in their respective domains'
              },
              {
                icon: Users,
                title: 'Proven Track Record',
                description: 'Our instructors have collectively trained over 50,000 successful professionals'
              },
              {
                icon: BookOpen,
                title: 'Real-world Projects',
                description: 'Learn through actual case studies and projects from their professional experience'
              }
            ].map((feature, index) => (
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

      {/* Meet Our Instructors */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-foreground mb-4">
              Meet Our Instructors
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get to know the experts who will guide your learning journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {instructors.map((instructor, index) => (
              <div 
                key={instructor.id} 
                className="card-professional animate-fade-in-up hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Profile Image */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-2xl">
                      {instructor.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                    <div className="bg-white rounded-full p-2 shadow-soft">
                      <Award className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                </div>

                {/* Basic Info */}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{instructor.name}</h3>
                  <div className="text-primary font-medium mb-1">{instructor.title}</div>
                  <div className="text-sm text-muted-foreground mb-3">{instructor.company}</div>
                  
                  {/* Stats */}
                  <div className="flex items-center justify-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-warning text-warning" />
                      <span>{instructor.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{instructor.studentsCount.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{instructor.experience}y exp</span>
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  {instructor.bio}
                </p>

                {/* Expertise Tags */}
                <div className="mb-6">
                  <div className="text-sm font-medium text-foreground mb-3">Expertise</div>
                  <div className="flex flex-wrap gap-2">
                    {instructor.expertise.slice(0, 4).map((skill, skillIndex) => (
                      <span 
                        key={skillIndex}
                        className="text-xs bg-primary-light text-primary px-2 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-4 border-t border-border">
                  <Link
                    to="/courses"
                    className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium text-center hover:bg-primary-hover transition-colors block"
                  >
                    View Courses
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-poppins font-bold text-foreground mb-6">
              Join Our Expert Team
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Are you an industry expert with a passion for teaching? 
              We're always looking for talented professionals to join our instructor community.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  title: 'Share Your Expertise',
                  description: 'Help shape the next generation of tech professionals with your knowledge'
                },
                {
                  title: 'Flexible Schedule',
                  description: 'Teach on your own schedule while maintaining your full-time career'
                },
                {
                  title: 'Competitive Compensation',
                  description: 'Earn additional income while making a meaningful impact'
                }
              ].map((benefit, index) => (
                <div key={index} className="card-professional text-center">
                  <h3 className="text-lg font-semibold text-foreground mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary-hover transition-colors"
              >
                Apply to Teach
              </Link>
              <Link
                to="/about"
                className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary-light transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Trainers;