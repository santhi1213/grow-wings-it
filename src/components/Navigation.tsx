import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, GraduationCap } from 'lucide-react';
import { courseCategories } from '../data/courseData';
import * as LucideIcons from 'lucide-react';

const Navigation = () => {
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const coursesRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (coursesRef.current && !coursesRef.current.contains(event.target as Node)) {
        setIsCoursesOpen(false);
        setActiveCategory(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCoursesHover = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsCoursesOpen(true);
  };

  const handleCoursesLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsCoursesOpen(false);
      setActiveCategory(null);
    }, 200);
  };

  const handleCategoryHover = (categoryId: string) => {
    setActiveCategory(categoryId);
  };

  const isActivePage = (path: string) => location.pathname === path;

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Trainers', path: '/trainers' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="text-xl font-poppins font-bold text-foreground">Grow Wings IT</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`font-medium transition-colors hover:text-primary ${
                isActivePage('/') 
                  ? 'text-primary border-b-2 border-primary' 
                  : 'text-foreground'
              }`}
            >
              Home
            </Link>

            {/* All Courses Dropdown */}
            <div 
              ref={coursesRef}
              className="relative"
              onMouseEnter={handleCoursesHover}
              onMouseLeave={handleCoursesLeave}
            >
              <button className="flex items-center space-x-1 font-medium text-foreground hover:text-primary transition-colors">
                <span>All Courses</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${isCoursesOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Main Dropdown */}
              <div className={`nav-dropdown ${isCoursesOpen ? 'show' : ''}`}>
                <div className="p-4">
                  <h3 className="font-semibold text-foreground mb-3">Course Categories</h3>
                  {courseCategories.map((category) => {
                    const IconComponent = LucideIcons[category.icon as keyof typeof LucideIcons] as React.ComponentType<any>;
                    return (
                      <div
                        key={category.id}
                        className="relative"
                        onMouseEnter={() => handleCategoryHover(category.id)}
                      >
                        <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors">
                          {IconComponent && <IconComponent className="h-5 w-5 text-primary" />}
                          <div>
                            <div className="font-medium text-foreground">{category.title}</div>
                            <div className="text-sm text-muted-foreground">{category.courses.length} courses</div>
                          </div>
                        </div>

                        {/* Subcategory Dropdown */}
                        <div className={`nav-submenu ${activeCategory === category.id ? 'show' : ''}`}>
                          <div className="p-4">
                            <h4 className="font-semibold text-foreground mb-3">{category.title}</h4>
                            <div className="space-y-2">
                              {category.courses.slice(0, 5).map((course) => (
                                <Link
                                  key={course.id}
                                  to={`/course/${course.id}`}
                                  className="block p-2 rounded hover:bg-muted transition-colors"
                                >
                                  <div className="font-medium text-foreground text-sm">{course.title}</div>
                                  <div className="text-xs text-muted-foreground">{course.duration} • {course.level}</div>
                                </Link>
                              ))}
                              <Link
                                to={`/courses/${category.id}`}
                                className="block p-2 text-primary font-medium text-sm hover:bg-primary-light rounded transition-colors"
                              >
                                View all {category.courses.length} courses →
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="border-t border-border p-4">
                  <Link
                    to="/courses"
                    className="block text-center bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary-hover transition-colors"
                  >
                    Browse All Courses
                  </Link>
                </div>
              </div>
            </div>

            {navItems.slice(1).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-medium transition-colors hover:text-primary ${
                  isActivePage(item.path) 
                    ? 'text-primary border-b-2 border-primary' 
                    : 'text-foreground'
                }`}
              >
                {item.name}
              </Link>
            ))}

            <Link
              to="/enroll"
              className="btn-hero px-6 py-2 text-sm"
            >
              Enroll Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-white absolute top-16 left-0 right-0 shadow-strong">
            <div className="p-4 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block py-2 font-medium transition-colors ${
                    isActivePage(item.path) ? 'text-primary' : 'text-foreground'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                to="/courses"
                className="block py-2 font-medium text-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                All Courses
              </Link>
              <Link
                to="/enroll"
                className="block bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Enroll Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;