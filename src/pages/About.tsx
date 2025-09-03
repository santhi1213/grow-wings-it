import React from 'react';
import { Award, Users, Target, BookOpen, CheckCircle, TrendingUp, Globe, Zap } from 'lucide-react';

const About = () => {
  const milestones = [
    { year: '2019', event: 'TechLearn Pro Founded', description: 'Started with a vision to democratize tech education' },
    { year: '2020', event: '10,000 Students Milestone', description: 'Reached our first major student milestone' },
    { year: '2021', event: 'Corporate Training Launch', description: 'Started enterprise training programs' },
    { year: '2022', event: '100+ Industry Partnerships', description: 'Built strong network with hiring partners' },
    { year: '2023', event: '50,000+ Graduates', description: 'Celebrated 50k successful career transformations' },
    { year: '2024', event: 'AI-Powered Learning Platform', description: 'Launched personalized learning with AI' }
  ];

  const values = [
    {
      icon: Target,
      title: 'Excellence in Education',
      description: 'We maintain the highest standards in curriculum design and delivery to ensure student success.'
    },
    {
      icon: Users,
      title: 'Student-Centric Approach',
      description: 'Every decision we make prioritizes student outcomes and career growth above all else.'
    },
    {
      icon: TrendingUp,
      title: 'Continuous Innovation',
      description: 'We constantly evolve our programs to match industry trends and emerging technologies.'
    },
    {
      icon: Globe,
      title: 'Inclusive Learning',
      description: 'We believe quality tech education should be accessible to everyone, regardless of background.'
    }
  ];

  const achievements = [
    { metric: '50,000+', label: 'Students Trained', icon: Users },
    { metric: '95%', label: 'Job Placement Rate', icon: Target },
    { metric: '500+', label: 'Hiring Partners', icon: Award },
    { metric: '4.8/5', label: 'Average Rating', icon: BookOpen },
    { metric: '200+', label: 'Expert Instructors', icon: Users },
    { metric: '85%', label: 'Salary Increase', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-5xl font-poppins font-bold text-foreground mb-6">
              Empowering <span className="text-gradient">Tech Careers</span> Since 2019
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              We're on a mission to bridge the skill gap in the tech industry by providing 
              world-class education that transforms careers and lives. Our comprehensive programs 
              have helped over 50,000 students transition into high-paying tech roles.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {achievements.slice(0, 4).map((achievement, index) => (
                <div key={index} className="text-center">
                  <achievement.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{achievement.metric}</div>
                  <div className="text-sm text-muted-foreground">{achievement.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in-up">
              <h2 className="text-4xl font-poppins font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                To democratize access to quality tech education and create a skilled workforce 
                that drives innovation. We believe that with the right guidance and resources, 
                anyone can master technology skills and build a successful career in tech.
              </p>
              <div className="space-y-4">
                {[
                  'Industry-relevant curriculum designed with hiring partners',
                  'Hands-on projects that build real-world skills',
                  'Mentorship from experienced professionals',
                  'Comprehensive career support and job assistance'
                ].map((point, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-accent flex-shrink-0" />
                    <span className="text-foreground">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="card-professional">
              <h3 className="text-2xl font-poppins font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                To be the global leader in technology education, recognized for creating 
                the most job-ready professionals in the industry.
              </p>
              <div className="bg-gradient-hero p-6 rounded-lg">
                <Zap className="h-12 w-12 text-primary mb-4" />
                <h4 className="text-lg font-semibold text-foreground mb-2">Innovation Driven</h4>
                <p className="text-sm text-muted-foreground">
                  We leverage cutting-edge technology and pedagogical methods to deliver 
                  the most effective learning experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-foreground mb-4">Our Journey</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From a small startup to a leading education platform - here's how we've grown
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-primary/20"></div>
              
              {milestones.map((milestone, index) => (
                <div 
                  key={index} 
                  className={`relative flex items-center mb-12 animate-fade-in-up ${
                    index % 2 === 0 ? 'justify-start' : 'justify-end'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                    <div className="card-professional">
                      <div className="text-primary font-bold text-lg mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-foreground mb-3">{milestone.event}</h3>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white shadow-soft"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-4 bg-primary-light rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-white mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Numbers that reflect our commitment to student success
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div 
                key={index} 
                className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-6 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <achievement.icon className="h-12 w-12 text-white mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-2">{achievement.metric}</div>
                <div className="text-white/80">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;