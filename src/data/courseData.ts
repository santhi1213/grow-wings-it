// Course categories and data structure
export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  price: number;
  rating: number;
  students: number;
  instructor: string;
  thumbnail: string;
}

export interface CourseCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  courses: Course[];
}

export const courseCategories: CourseCategory[] = [
  {
    id: 'ai-ml-data',
    title: 'AI/ML/Data Science/Gen AI',
    description: 'Master artificial intelligence, machine learning, and generative AI technologies',
    icon: 'Brain',
    courses: [
      {
        id: 'Cloud Computing Fundamentals',
        title: 'Cloud Computing Fundamentals',
        description: 'Complete introduction to ML algorithms, statistics, and practical implementation',
        duration: '12 weeks',
        level: 'Beginner',
        price: 15999,
        rating: 4.8,
        students: 1250,
        instructor: 'Dr. Priya Sharma',
        thumbnail: '/course-ml.jpg'
      },
      {
        id: 'deep-learning-neural-networks',
        title: 'Deep Learning & Neural Networks',
        description: 'Advanced neural networks, CNNs, RNNs, and modern deep learning architectures',
        duration: '16 weeks',
        level: 'Advanced',
        price: 22999,
        rating: 4.9,
        students: 890,
        instructor: 'Amit Patel',
        thumbnail: '/course-dl.jpg'
      },
      {
        id: 'data-science-python',
        title: 'Data Science with Python',
        description: 'Complete data science pipeline from data collection to visualization and insights',
        duration: '14 weeks',
        level: 'Intermediate',
        price: 18999,
        rating: 4.7,
        students: 1560,
        instructor: 'Sarah Johnson',
        thumbnail: '/course-ds.jpg'
      },
      {
        id: 'generative-ai-chatgpt',
        title: 'Generative AI & Large Language Models',
        description: 'Master ChatGPT, GPT-4, prompt engineering, and building AI applications',
        duration: '10 weeks',
        level: 'Intermediate',
        price: 19999,
        rating: 4.9,
        students: 2100,
        instructor: 'Raj Kumar',
        thumbnail: '/course-genai.jpg'
      },
      {
        id: 'computer-vision',
        title: 'Computer Vision & Image Processing',
        description: 'Advanced image processing, object detection, and computer vision applications',
        duration: '12 weeks',
        level: 'Advanced',
        price: 21999,
        rating: 4.6,
        students: 720,
        instructor: 'Dr. Lisa Chen',
        thumbnail: '/course-cv.jpg'
      }
    ]
  },
  {
    id: 'full-stack-development',
    title: 'Full Stack Development',
    description: 'Complete web development from frontend to backend and deployment',
    icon: 'Code2',
    courses: [
      {
        id: 'react-frontend-development',
        title: 'Modern React Frontend Development',
        description: 'Master React, Next.js, TypeScript, and modern frontend development practices',
        duration: '14 weeks',
        level: 'Intermediate',
        price: 17999,
        rating: 4.8,
        students: 1890,
        instructor: 'Michael Rodriguez',
        thumbnail: '/course-react.jpg'
      },
      {
        id: 'nodejs-backend-development',
        title: 'Node.js Backend Development',
        description: 'Build scalable backend APIs with Node.js, Express, and database integration',
        duration: '12 weeks',
        level: 'Intermediate',
        price: 16999,
        rating: 4.7,
        students: 1450,
        instructor: 'Kiran Mehta',
        thumbnail: '/course-nodejs.jpg'
      },
      {
        id: 'full-stack-mern',
        title: 'MERN Stack Complete Course',
        description: 'MongoDB, Express, React, Node.js - complete full-stack development',
        duration: '18 weeks',
        level: 'Advanced',
        price: 24999,
        rating: 4.9,
        students: 1120,
        instructor: 'Neha Gupta',
        thumbnail: '/course-mern.jpg'
      },
      {
        id: 'vue-angular-development',
        title: 'Vue.js & Angular Development',
        description: 'Master popular frontend frameworks for enterprise applications',
        duration: '16 weeks',
        level: 'Intermediate',
        price: 19999,
        rating: 4.6,
        students: 680,
        instructor: 'David Kim',
        thumbnail: '/course-vue-angular.jpg'
      },
      {
        id: 'mobile-app-development',
        title: 'React Native Mobile Development',
        description: 'Build cross-platform mobile apps with React Native and modern tools',
        duration: '14 weeks',
        level: 'Advanced',
        price: 22999,
        rating: 4.8,
        students: 920,
        instructor: 'Arjun Singh',
        thumbnail: '/course-mobile.jpg'
      }
    ]
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud Infrastructure',
    description: 'Master cloud platforms, DevOps, and scalable infrastructure management',
    icon: 'Cloud',
    courses: [
      {
        id: 'aws-cloud-practitioner',
        title: 'AWS Cloud Practitioner Certification',
        description: 'Complete AWS fundamentals and prepare for Cloud Practitioner certification',
        duration: '8 weeks',
        level: 'Beginner',
        price: 14999,
        rating: 4.7,
        students: 2340,
        instructor: 'Rajesh Khanna',
        thumbnail: '/course-aws.jpg'
      },
      {
        id: 'azure-fundamentals',
        title: 'Microsoft Azure Fundamentals',
        description: 'Master Azure services, architecture, and deployment strategies',
        duration: '10 weeks',
        level: 'Beginner',
        price: 15999,
        rating: 4.6,
        students: 1680,
        instructor: 'Priyanka Sharma',
        thumbnail: '/course-azure.jpg'
      },
      {
        id: 'devops-kubernetes-docker',
        title: 'DevOps with Kubernetes & Docker',
        description: 'Container orchestration, CI/CD pipelines, and modern DevOps practices',
        duration: '16 weeks',
        level: 'Advanced',
        price: 23999,
        rating: 4.9,
        students: 890,
        instructor: 'Vikram Agarwal',
        thumbnail: '/course-devops.jpg'
      },
      {
        id: 'google-cloud-platform',
        title: 'Google Cloud Platform (GCP)',
        description: 'Master GCP services, BigQuery, AI/ML services, and cloud architecture',
        duration: '12 weeks',
        level: 'Intermediate',
        price: 18999,
        rating: 4.8,
        students: 1210,
        instructor: 'Sanjay Patel',
        thumbnail: '/course-gcp.jpg'
      },
      {
        id: 'terraform-infrastructure',
        title: 'Infrastructure as Code with Terraform',
        description: 'Automate cloud infrastructure deployment and management with Terraform',
        duration: '10 weeks',
        level: 'Advanced',
        price: 20999,
        rating: 4.7,
        students: 650,
        instructor: 'Meera Rao',
        thumbnail: '/course-terraform.jpg'
      }
    ]
  },
  {
    id: 'programming-languages',
    title: 'Programming Language Mastery',
    description: 'Master popular programming languages and advanced programming concepts',
    icon: 'Terminal',
    courses: [
      {
        id: 'python-complete-course',
        title: 'Complete Python Programming',
        description: 'From basics to advanced Python programming, libraries, and frameworks',
        duration: '12 weeks',
        level: 'Beginner',
        price: 13999,
        rating: 4.8,
        students: 3450,
        instructor: 'Rohan Verma',
        thumbnail: '/course-python.jpg'
      },
      {
        id: 'java-enterprise-development',
        title: 'Java Enterprise Development',
        description: 'Complete Java programming with Spring Boot, microservices, and enterprise patterns',
        duration: '16 weeks',
        level: 'Intermediate',
        price: 19999,
        rating: 4.7,
        students: 1890,
        instructor: 'Deepika Nair',
        thumbnail: '/course-java.jpg'
      },
      {
        id: 'golang-backend-development',
        title: 'Go (Golang) Backend Development',
        description: 'Master Go programming for high-performance backend development and microservices',
        duration: '14 weeks',
        level: 'Advanced',
        price: 21999,
        rating: 4.6,
        students: 780,
        instructor: 'Abhishek Jain',
        thumbnail: '/course-golang.jpg'
      },
      {
        id: 'rust-systems-programming',
        title: 'Rust Systems Programming',
        description: 'Learn Rust for systems programming, memory safety, and high-performance applications',
        duration: '16 weeks',
        level: 'Advanced',
        price: 24999,
        rating: 4.9,
        students: 420,
        instructor: 'Kavya Reddy',
        thumbnail: '/course-rust.jpg'
      },
      {
        id: 'c-plus-plus-advanced',
        title: 'Advanced C++ Programming',
        description: 'Modern C++ features, STL, design patterns, and performance optimization',
        duration: '14 weeks',
        level: 'Advanced',
        price: 20999,
        rating: 4.7,
        students: 980,
        instructor: 'Suresh Kumar',
        thumbnail: '/course-cpp.jpg'
      }
    ]
  }
];

// Company partnerships
export const partnerCompanies = [
  { name: 'TechCorp Solutions', logo: '/partners/techcorp.png', type: 'Hiring Partner' },
  { name: 'InnovateLabs', logo: '/partners/innovate.png', type: 'Training Partner' },
  { name: 'DataVision Analytics', logo: '/partners/datavision.png', type: 'Industry Partner' },
  { name: 'CloudFirst Technologies', logo: '/partners/cloudfirst.png', type: 'Technology Partner' },
  { name: 'StartupHub Ventures', logo: '/partners/startuphub.png', type: 'Placement Partner' },
  { name: 'DevSphere Systems', logo: '/partners/devsphere.png', type: 'Hiring Partner' },
  { name: 'AICore Research', logo: '/partners/aicore.png', type: 'Research Partner' },
  { name: 'NextGen Software', logo: '/partners/nextgen.png', type: 'Training Partner' }
];

// Instructor profiles
export interface Instructor {
  id: string;
  name: string;
  title: string;
  company: string;
  experience: number;
  expertise: string[];
  rating: number;
  studentsCount: number;
  bio: string;
  image: string;
  linkedin?: string;
}

export const instructors: Instructor[] = [
  {
    id: 'priya-sharma',
    name: 'Dr. Priya Sharma',
    title: 'Senior AI Research Engineer',
    company: 'TechCorp Solutions',
    experience: 8,
    expertise: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Python'],
    rating: 4.9,
    studentsCount: 2400,
    bio: 'Dr. Priya has 8 years of experience in AI/ML with expertise in computer vision and NLP. Previously worked at leading AI startups and has published 15+ research papers.',
    image: '/instructors/priya.jpg'
  },
  {
    id: 'amit-patel',
    name: 'Amit Patel',
    title: 'Lead Machine Learning Engineer',
    company: 'DataVision Analytics',
    experience: 6,
    expertise: ['Neural Networks', 'TensorFlow', 'PyTorch', 'MLOps'],
    rating: 4.8,
    studentsCount: 1890,
    bio: 'Amit specializes in deep learning and has built ML systems at scale. Expert in neural network architectures and production ML deployment.',
    image: '/instructors/amit.jpg'
  },
  {
    id: 'sarah-johnson',
    name: 'Sarah Johnson',
    title: 'Senior Data Scientist',
    company: 'InnovateLabs',
    experience: 7,
    expertise: ['Data Science', 'Statistics', 'Python', 'Data Visualization'],
    rating: 4.7,
    studentsCount: 2100,
    bio: 'Sarah has extensive experience in data science consulting and has helped 50+ companies implement data-driven solutions.',
    image: '/instructors/sarah.jpg'
  },
  {
    id: 'michael-rodriguez',
    name: 'Michael Rodriguez',
    title: 'Full Stack Development Lead',
    company: 'DevSphere Systems',
    experience: 9,
    expertise: ['React', 'Node.js', 'TypeScript', 'System Architecture'],
    rating: 4.8,
    studentsCount: 3200,
    bio: 'Michael has led development teams at multiple startups and has expertise in modern web technologies and scalable architecture.',
    image: '/instructors/michael.jpg'
  },
  {
    id: 'kiran-mehta',
    name: 'Kiran Mehta',
    title: 'Backend Engineering Manager',
    company: 'CloudFirst Technologies',
    experience: 8,
    expertise: ['Node.js', 'Microservices', 'AWS', 'Database Design'],
    rating: 4.7,
    studentsCount: 2850,
    bio: 'Kiran has extensive experience in building scalable backend systems and has managed engineering teams in high-growth startups.',
    image: '/instructors/kiran.jpg'
  },
  {
    id: 'rajesh-khanna',
    name: 'Rajesh Khanna',
    title: 'Cloud Solutions Architect',
    company: 'NextGen Software',
    experience: 10,
    expertise: ['AWS', 'Cloud Architecture', 'DevOps', 'Terraform'],
    rating: 4.9,
    studentsCount: 3100,
    bio: 'Rajesh is an AWS certified architect with 10 years of experience in cloud infrastructure and has designed systems for Fortune 500 companies.',
    image: '/instructors/rajesh.jpg'
  }
];