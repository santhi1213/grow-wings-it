import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Search, Filter, Star, Clock, Users, Award, ChevronDown } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { courseCategories, Course } from '../data/courseData';

// Import course images
import courseAiMlImage from '../assets/course-ai-ml.jpg';
import courseFullstackImage from '../assets/course-fullstack.jpg';
import courseCloudImage from '../assets/course-cloud.jpg';
import courseProgrammingImage from '../assets/course-programming.jpg';

const Courses = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('popularity');
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);

  // Function to get course image based on category
  const getCourseImage = (course: Course) => {
    // Find which category this course belongs to
    const category = courseCategories.find(cat => 
      cat.courses.some(c => c.id === course.id)
    );
    
    switch (category?.id) {
      case 'ai-ml-data':
        return courseAiMlImage;
      case 'full-stack-development':
        return courseFullstackImage;
      case 'cloud-infrastructure':
        return courseCloudImage;
      case 'programming-languages':
        return courseProgrammingImage;
      default:
        return courseAiMlImage; // fallback
    }
  };

  // Get courses based on category or show all
  const allCourses = categoryId 
    ? courseCategories.find(cat => cat.id === categoryId)?.courses || []
    : courseCategories.flatMap(cat => cat.courses);

  const currentCategory = categoryId 
    ? courseCategories.find(cat => cat.id === categoryId)
    : null;

  useEffect(() => {
    let courses = [...allCourses];

    // Filter by search term
    if (searchTerm) {
      courses = courses.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by level
    if (selectedLevel !== 'all') {
      courses = courses.filter(course => course.level === selectedLevel);
    }

    // Sort courses
    switch (sortBy) {
      case 'popularity':
        courses.sort((a, b) => b.students - a.students);
        break;
      case 'rating':
        courses.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-low':
        courses.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        courses.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    setFilteredCourses(courses);
  }, [allCourses, searchTerm, selectedLevel, sortBy]);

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

  return (
    <div className="min-h-screen bg-muted/20">
      {/* Header */}
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="text-center animate-fade-in-up">
            <h1 className="text-4xl lg:text-5xl font-poppins font-bold text-foreground mb-4">
              {currentCategory ? currentCategory.title : 'All Courses'}
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              {currentCategory 
                ? currentCategory.description 
                : 'Discover our comprehensive collection of technology courses designed to advance your career'
              }
            </p>
            <div className="inline-flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4" />
                <span>Industry Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>Expert Instructors</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Lifetime Access</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 bg-white border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-lg">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 items-center">
              {/* Level Filter */}
              <div className="relative">
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="appearance-none bg-white border border-border rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  <option value="all">All Levels</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>

              {/* Sort Filter */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-border rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  <option value="popularity">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>

              <div className="text-sm text-muted-foreground">
                {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''} found
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Categories (if showing all courses) */}
      {!categoryId && (
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-poppins font-bold text-foreground mb-8">Browse by Category</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {courseCategories.map((category, index) => (
                <Link
                  key={category.id}
                  to={`/courses/${category.id}`}
                  className="card-course group animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-primary-light rounded-lg">
                      {(() => {
                        const IconComponent = LucideIcons[category.icon as keyof typeof LucideIcons] as React.ComponentType<any>;
                        return IconComponent ? <IconComponent className="h-6 w-6 text-primary" /> : <div className="h-6 w-6 text-primary"></div>;
                      })()}
                    </div>
                    <span className="text-xs bg-accent-light text-accent px-2 py-1 rounded-full">
                      {category.courses.length} courses
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {category.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Course Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {filteredCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course, index) => (
                <div 
                  key={course.id} 
                  className="card-course animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Course Image */}
                  <div className="h-48 rounded-lg mb-4 overflow-hidden">
                    <img 
                      src={getCourseImage(course)} 
                      alt={course.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Course Info */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`text-xs px-2 py-1 rounded-full ${getLevelColor(course.level)}`}>
                        {course.level}
                      </span>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-warning text-warning" />
                        <span className="text-sm text-muted-foreground">{course.rating}</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-foreground line-clamp-2">
                      {course.title}
                    </h3>

                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {course.description}
                    </p>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <div>
                        <div className="text-lg font-bold text-foreground">{formatPrice(course.price)}</div>
                        <div className="text-xs text-muted-foreground">by {course.instructor}</div>
                      </div>
                      <Link
                        to={`/course/${course.id}`}
                        className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No courses found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search criteria or browse all available courses.
              </p>
              <Link
                to="/courses"
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary-hover transition-colors"
              >
                Browse All Courses
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Courses;