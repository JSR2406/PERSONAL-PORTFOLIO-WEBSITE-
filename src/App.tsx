import { useState, useEffect, useRef } from 'react';
import { 
  Home, User, Code, Briefcase, Calendar, Award, Mail, Phone, MapPin, 
  Github, Linkedin, Download, ExternalLink, Terminal, Sparkles, 
  Brain, Cpu, Database, Globe, Palette, TrendingUp, BarChart3, 
  FileText, ChevronRight, Zap, Target, GraduationCap, Heart,
  Eye, Rocket, Star, Users, CheckCircle2, ArrowRight, Send,
  Code2, Layers, Box, Boxes, MousePointer2, Workflow, Activity,
  LineChart, PieChart, BarChart, TrendingDown, Lightbulb, ShieldCheck,
  GitBranch, GitCommit, GitPullRequest, Package, Server, Cloud,
  Smartphone, Monitor, Tablet, Laptop, Wifi, Link2, Settings,
  BookOpen, Coffee, MessageCircle, AtSign, Instagram, Twitter,
  Facebook, Youtube, Rss, Search, Filter, Menu, X, Plus,
  Minus, ChevronDown, ChevronUp, ChevronLeft, ArrowUpRight,
  Share2, Bookmark, Flag, Bell, AlertCircle, Info, HelpCircle, 
  CheckCircle, XCircle, Loader, RefreshCw, RotateCw, Repeat, 
  Shuffle, Maximize2, Network, Codesandbox, Hexagon, Triangle,
  Trophy, Medal
} from 'lucide-react';
import Spline from '@splinetool/react-spline';
import profileImage from 'figma:asset/327d0ab60ed3cb48f1ef415c6eaf8ce80f346961.png';

/* ============================================
   SIMPLE BACKGROUND
   ============================================ */
const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Static Gradient Base */}
      <div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 20% 50%, rgba(var(--accent-visual), 0.15) 0%, transparent 50%),
                      radial-gradient(circle at 80% 80%, rgba(var(--accent-interaction), 0.15) 0%, transparent 50%),
                      rgb(var(--bg-primary))`
        }}
      />
    </div>
  );
};

/* ============================================
   FLOATING ICON COMPONENT
   ============================================ */
const FloatingIcon = ({ Icon, delay = 0 }: { Icon: any; delay?: number }) => {
  return (
    <div
      className="absolute opacity-10"
      style={{
        animation: `floatRandom 15s ease-in-out infinite ${delay}s`
      }}
    >
      <Icon 
        className="w-8 h-8"
        style={{ color: 'rgb(var(--accent-visual))' }}
      />
    </div>
  );
};

/* ============================================
   TYPEWRITER TEXT COMPONENT
   ============================================ */
const TypewriterText = ({ texts }: { texts: string[] }) => {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentText.length) {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setTextIndex((textIndex + 1) % texts.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, textIndex, isDeleting, texts]);

  return (
    <span className="inline-flex items-center gap-2">
      <Sparkles className="w-6 h-6 inline-block animate-pulse" style={{ color: 'rgb(var(--accent-visual))' }} />
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

/* ============================================
   MODE TOGGLE COMPONENT
   ============================================ */
const ModeToggle = () => {
  const [isHackerMode, setIsHackerMode] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isHackerMode) {
      root.style.setProperty('--bg-primary', '10, 15, 13');
      root.style.setProperty('--bg-surface', '15, 25, 20');
      root.style.setProperty('--text-primary', '0, 255, 65');
      root.style.setProperty('--text-secondary', '0, 200, 50');
      root.style.setProperty('--accent-interaction', '0, 208, 156');
      root.style.setProperty('--accent-visual', '187, 134, 252');
    } else {
      root.style.setProperty('--bg-primary', '11, 15, 25');
      root.style.setProperty('--bg-surface', '19, 26, 42');
      root.style.setProperty('--text-primary', '240, 244, 248');
      root.style.setProperty('--text-secondary', '160, 174, 192');
      root.style.setProperty('--accent-interaction', '0, 208, 156');
      root.style.setProperty('--accent-visual', '187, 134, 252');
    }
  }, [isHackerMode]);

  return (
    <button
      onClick={() => setIsHackerMode(!isHackerMode)}
      className="relative w-16 h-8 rounded-full transition-all duration-500 border-2 group"
      style={{
        backgroundColor: isHackerMode ? 'rgba(0, 255, 65, 0.2)' : 'rgba(var(--accent-interaction), 0.2)',
        borderColor: isHackerMode ? 'rgb(0, 255, 65)' : 'rgb(var(--accent-interaction))'
      }}
      title={isHackerMode ? 'Switch to Recruiter Mode' : 'Switch to Hacker Mode'}
    >
      {/* Animated glow */}
      <div 
        className="absolute inset-0 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: isHackerMode ? 'rgba(0, 255, 65, 0.4)' : 'rgba(var(--accent-interaction), 0.4)'
        }}
      />
      
      <div
        className="absolute top-0.5 w-6 h-6 rounded-full transition-all duration-500 flex items-center justify-center text-xs shadow-lg"
        style={{
          left: isHackerMode ? 'calc(100% - 1.75rem)' : '0.125rem',
          backgroundColor: isHackerMode ? 'rgb(0, 255, 65)' : 'rgb(var(--accent-interaction))',
          color: 'rgb(var(--bg-primary))',
          transform: 'scale(1)',
          animation: 'pulse 2s ease-in-out infinite'
        }}
      >
        {isHackerMode ? <Terminal className="w-3 h-3" /> : <Briefcase className="w-3 h-3" />}
      </div>
    </button>
  );
};

/* ============================================
   SCROLL PROGRESS INDICATOR
   ============================================ */
const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (window.scrollY / totalHeight) * 100;
      setProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className="fixed top-0 left-0 h-1 z-[100] transition-all duration-300"
      style={{
        width: `${progress}%`,
        background: 'linear-gradient(90deg, rgb(var(--accent-interaction)), rgb(var(--accent-visual)))',
        boxShadow: '0 0 10px rgba(var(--accent-interaction), 0.8)'
      }}
    />
  );
};

/* ============================================
   ENHANCED STAT CARD
   ============================================ */
const StatCard = ({ icon: Icon, value, label, delay }: { icon: any; value: string; label: string; delay: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setIsVisible(true), delay);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) observer.observe(cardRef.current);

    return () => {
      if (cardRef.current) observer.unobserve(cardRef.current);
    };
  }, [delay]);

  return (
    <div
      ref={cardRef}
      className={`group relative backdrop-blur-xl rounded-2xl p-6 border transition-all duration-700 hover:scale-105 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{
        backgroundColor: 'rgba(var(--bg-surface), 0.6)',
        borderColor: 'rgba(var(--text-primary), 0.08)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)'
      }}
    >
      <div className="flex items-center gap-4">
        <div 
          className="p-3 rounded-xl transition-all duration-300 group-hover:scale-110"
          style={{
            background: 'linear-gradient(135deg, rgba(var(--accent-interaction), 0.2), rgba(var(--accent-visual), 0.2))',
            border: '1px solid rgba(var(--accent-visual), 0.3)'
          }}
        >
          <Icon className="w-6 h-6" style={{ color: 'rgb(var(--accent-visual))' }} />
        </div>
        <div>
          <div className="text-3xl font-bold mb-1" style={{ color: 'rgb(var(--text-primary))' }}>{value}</div>
          <div className="text-sm" style={{ color: 'rgb(var(--text-secondary))' }}>{label}</div>
        </div>
      </div>
    </div>
  );
};

/* ============================================
   MORPHING CONTACT BUTTON
   ============================================ */
const MorphingButton = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    const subject = `Portfolio Contact from ${name}`;
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
    window.open(`mailto:janmejay24.official@gmail.com?subject=${subject}&body=${body}`, '_blank');
    
    setTimeout(() => {
      setIsSubmitted(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="group">
        <label className="flex items-center gap-2 text-sm mb-2" style={{ color: 'rgb(var(--text-secondary))' }}>
          <User className="w-4 h-4" />
          Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-lg border-2 bg-transparent transition-all duration-300 focus:outline-none"
          style={{
            borderColor: 'rgba(var(--text-primary), 0.2)',
            color: 'rgb(var(--text-primary))'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'rgb(var(--accent-interaction))';
            e.target.style.boxShadow = '0 0 20px rgba(var(--accent-interaction), 0.3)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(var(--text-primary), 0.2)';
            e.target.style.boxShadow = 'none';
          }}
        />
      </div>
      
      <div className="group">
        <label className="flex items-center gap-2 text-sm mb-2" style={{ color: 'rgb(var(--text-secondary))' }}>
          <Mail className="w-4 h-4" />
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-lg border-2 bg-transparent transition-all duration-300 focus:outline-none"
          style={{
            borderColor: 'rgba(var(--text-primary), 0.2)',
            color: 'rgb(var(--text-primary))'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'rgb(var(--accent-interaction))';
            e.target.style.boxShadow = '0 0 20px rgba(var(--accent-interaction), 0.3)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(var(--text-primary), 0.2)';
            e.target.style.boxShadow = 'none';
          }}
        />
      </div>
      
      <div className="group">
        <label className="flex items-center gap-2 text-sm mb-2" style={{ color: 'rgb(var(--text-secondary))' }}>
          <MessageCircle className="w-4 h-4" />
          Message
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={4}
          className="w-full px-4 py-3 rounded-lg border-2 bg-transparent transition-all duration-300 focus:outline-none resize-none"
          style={{
            borderColor: 'rgba(var(--text-primary), 0.2)',
            color: 'rgb(var(--text-primary))'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'rgb(var(--accent-interaction))';
            e.target.style.boxShadow = '0 0 20px rgba(var(--accent-interaction), 0.3)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(var(--text-primary), 0.2)';
            e.target.style.boxShadow = 'none';
          }}
        />
      </div>
      
      <button
        type="submit"
        disabled={isSubmitted}
        className="group relative w-full py-4 rounded-lg font-semibold overflow-hidden transition-all duration-500 hover:scale-[1.02]"
        style={{
          background: isSubmitted 
            ? 'rgb(var(--accent-visual))' 
            : 'linear-gradient(135deg, rgb(var(--accent-interaction)), rgb(var(--accent-visual)))',
          color: 'rgb(var(--text-primary))',
          transform: isSubmitted ? 'scale(0.98)' : 'scale(1)',
          boxShadow: isSubmitted ? 'none' : '0 10px 30px rgba(var(--accent-interaction), 0.4)'
        }}
      >
        {/* Animated shimmer */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
        
        <span className={`flex items-center justify-center gap-2 transition-opacity duration-300 ${isSubmitted ? 'opacity-0' : 'opacity-100'}`}>
          <Send className="w-5 h-5" />
          Send Message
        </span>
        <span 
          className={`absolute inset-0 flex items-center justify-center gap-2 transition-opacity duration-300 ${
            isSubmitted ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <CheckCircle2 className="w-5 h-5" />
          Message Sent!
        </span>
      </button>
    </form>
  );
};

/* ============================================
   ENHANCED PROJECT CARD
   ============================================ */
const ExplodingProjectCard = ({ project, delay, dataProject }: { project: any; delay: number; dataProject: string }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setIsVisible(true), delay);
          }
        });
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById(`project-${delay}`);
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [delay]);

  return (
    <div
      id={`project-${delay}`}
      data-project={dataProject}
      className={`group relative cursor-pointer transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'
      }`}
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Layer with polymorphic shape */}
      <div
        className="absolute inset-0 backdrop-blur-xl transition-all duration-500"
        style={{
          backgroundColor: 'rgba(var(--bg-surface), 0.8)',
          border: '1px solid rgba(var(--text-primary), 0.1)',
          borderRadius: isHovered ? '1.5rem' : '1rem',
          transform: isHovered ? 'translateZ(-20px) scale(1.02)' : 'translateZ(0)',
          transformStyle: 'preserve-3d',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)'
        }}
      />

      {/* Main Content */}
      <div
        className="relative p-6 transition-all duration-500"
        style={{
          transform: isHovered ? 'translateZ(30px)' : 'translateZ(0)',
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Icon with polymorphic animation */}
        <div className="relative mb-4">
          <div className="text-5xl relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
            {project.icon}
          </div>
        </div>
        
        <h3 className="text-xl text-[#F0F4F8] mb-3 font-semibold group-hover:text-[#00D09C] transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-[#A0AEC0] text-sm mb-4 leading-relaxed">
          {project.description}
        </p>
        
        {/* Tags with enhanced styling */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag: string, idx: number) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-xs rounded-full font-mono transition-all duration-300 hover:scale-110 cursor-default"
              style={{
                background: 'rgba(var(--accent-interaction), 0.15)',
                color: 'rgb(var(--accent-interaction))',
                border: '1px solid rgba(var(--accent-interaction), 0.3)',
                animation: isHovered ? `tagFloat 2s ease-in-out infinite ${idx * 0.1}s` : 'none'
              }}
            >
              {tag}
            </span>
          ))}
        </div>
        
        {/* GitHub Button with icon animation */}
        {project.github && (
          <a
            href={project.github}
            target="__blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 transition-all duration-300 hover:scale-105"
            style={{
              borderColor: 'rgba(187, 134, 252, 0.3)',
              color: '#BB86FC',
              backgroundColor: 'rgba(187, 134, 252, 0.1)',
              boxShadow: '0 4px 15px rgba(187, 134, 252, 0.2)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <Github className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-300" />
            <span className="text-sm font-semibold">View Code</span>
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
          </a>
        )}
      </div>

      {/* Floating Badge */}
      <div
        className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 transition-all duration-500"
        style={{
          background: 'linear-gradient(135deg, #00BFFF, #00D09C)',
          color: '#0B0F19',
          transform: isHovered ? 'translateZ(50px) scale(1.1) rotate(-5deg)' : 'translateZ(0)',
          transformStyle: 'preserve-3d',
          boxShadow: isHovered ? '0 10px 30px rgba(0, 191, 255, 0.6)' : 'none'
        }}
      >
        <Star className="w-3 h-3 fill-current" />
        Featured
      </div>
    </div>
  );
};

/* ============================================
   MAIN APP COMPONENT
   ============================================ */
export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
      
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'achievements', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const projects = [
    {
      title: 'Epispy — Disease Epidemic Predictor',
      description: 'Built for MumbaiHacks Round 2 - A comprehensive epidemic prediction system using machine learning to forecast disease outbreaks. Implemented data analysis, predictive modeling, and visualization for real-time epidemic monitoring.',
      tags: ['ML', 'Python', 'Data Science', 'Hackathon'],
      icon: '🦠',
      dataProject: 'epispy-epidemic',
      github: 'https://github.com/JSR2406/EPISPY-DEMO-'
    },
    {
      title: 'Heart Disease Prediction System',
      description: 'Advanced Excel-based predictive analytics project using statistical modeling and data visualization to predict heart disease risk. Implemented complex formulas, pivot tables, and interactive dashboards for medical data analysis.',
      tags: ['Advanced Excel', 'Analytics', 'Healthcare'],
      icon: '❤️',
      dataProject: 'heart-disease',
      github: 'https://docs.google.com/presentation/d/1XzU2yikHn3PyZHPqs0mSxV558uOdIZLA/edit?usp=sharing&ouid=108338498767957209632&rtpof=true&sd=true'
    },
    {
      title: 'Fake News Detector System',
      description: 'Developed an ML-based classifier to identify misinformation from text messages. Implemented data preprocessing, feature extraction, and model evaluation to achieve high detection accuracy.',
      tags: ['ML', 'NLP', 'Python'],
      icon: '🔍',
      dataProject: 'fake-news',
      github: 'https://github.com/JSR2406/MINI-PROJECT-FAKE-NEWS-DETECTOR-'
    },
    {
      title: 'Sambhav 3.0 — Techfest Website',
      description: 'Led a 10-member team to design, build, and deploy the official college techfest website. Oversaw sprint planning, frontend and backend coordination, and final deployment.',
      tags: ['Web Dev', 'Leadership', 'React'],
      icon: '🎪',
      dataProject: 'sambhav',
      github: 'https://github.com/JSR2406/Sambhav3.0-2025'
    },
    {
      title: 'Telemedicine Healthcare App',
      description: 'Prototyped a healthcare consultation app with appointment scheduling, triage logic, and remote-care dashboard. Contributed to backend APIs and interface design.',
      tags: ['Full Stack', 'Healthcare', 'SIH'],
      icon: '🏥',
      dataProject: 'telemedicine',
      github: 'https://github.com/JSR2406/Telemedicine-health-care-system-SIH-'
    },
    {
      title: 'Student Performance Tracker',
      description: 'Created interactive dashboards for tracking academic performance. Developed visual KPIs and drill-downs enabling faculty to identify low-performing segments.',
      tags: ['Power BI', 'Analytics', 'Dashboard'],
      icon: '📊',
      dataProject: 'tracker',
      github: 'https://docs.google.com/document/d/1uSNsrdObLdJgDZCvt7HIF8EQmbewOYWULnN4aUECFnw/edit?tab=t.0'
    }
  ];

  const experiences = [
    {
      title: 'Workflow Automation Developer',
      company: 'n8n',
      period: 'Current',
      description: 'Building and refining automated workflows using n8n for complex, multi-step business process automation and integration solutions.',
      icon: Workflow
    },
    {
      title: 'Web Development Intern',
      company: 'VaultOfCodes (AICTE)',
      period: 'Jun 2025 – Jul 2025',
      description: 'Built responsive web pages using HTML/CSS/JS and collaborated on API integration. Contributed to project-based learning modules and documentation.',
      icon: Code2
    },
    {
      title: 'Technical Lead',
      company: 'Sambhav 3.0 (College Techfest)',
      period: 'Current',
      description: 'Led a 10-member cross-functional team to deliver the full event website. Managed technical workflows and quality control for all project modules.',
      icon: Users
    },
    {
      title: 'Sales & Management Intern',
      company: 'RoomiesX',
      period: 'Jan 2025 – Mar 2025',
      description: 'Prepared product pitches and improved interpersonal communication with clients. Supported marketing operations and collected user feedback for product refinement.',
      icon: TrendingUp
    },
    {
      title: 'Google AI-ML Virtual Internship',
      company: 'Eduskills & Google',
      period: 'Completed (2025)',
      description: 'Completed foundation and hands-on modules in machine learning, model building, and deployment using Google Cloud AI tools.',
      icon: GraduationCap
    },
    {
      title: 'CPMC Gunner',
      company: 'Team Endeavours',
      period: 'Current',
      description: 'Solved 40+ LeetCode problems and actively learning Data Structures & Algorithms in C++.',
      icon: Zap
    }
  ];

  const achievements = [
    { text: 'Class X School Topper (97.2%)', icon: Trophy },
    { text: 'Class XII 3rd Rank in PCM Stream (89.4%)', icon: Award },
    { text: 'Current CGPA: 9.66/10 | Class Rank: 1', icon: Target },
    { text: 'Technical Lead – Sambhav 3.0 (led 10-member team)', icon: Users },
    { text: 'House Captain – The Aditya Birla Public School (2022–2023)', icon: Star },
    { text: 'Participant – Smart India Hackathon', icon: Lightbulb }
  ];

  const certifications = [
    { text: 'Oracle AI Foundation & Generative AI Skills Foundation – Oracle (2025)', icon: ShieldCheck },
    { text: 'Google AI-ML Virtual Internship Program Completion – Eduskills & Google (2025)', icon: Brain },
    { text: 'Cisco Data Analytics Certification – Cisco', icon: Database },
    { text: 'Google Digital Marketing & E-Commerce Certification – Google', icon: Globe },
    { text: 'Design Thinking Course – NPTEL (IIT Madras)', icon: Palette },
    { text: 'Python, MS Excel Certifications – Udemy', icon: Code },
    { text: 'Git, ReactJS, Flutterflow, SQL Certifications – LetsUpgrade', icon: GitBranch }
  ];

  const skillsData = {
    'Programming': {
      skills: ['Python', 'C++', 'SQL', 'HTML', 'CSS', 'JavaScript', 'ReactJS', 'TypeScript'],
      icon: Code2
    },
    'ML & Libraries': {
      skills: ['NumPy', 'Pandas', 'Matplotlib', 'scikit-learn'],
      icon: Brain
    },
    'Data & BI Tools': {
      skills: ['Power BI', 'Tableau', 'Excel', 'Advanced Excel', 'Jupyter Notebook'],
      icon: BarChart3
    },
    'Other Tools': {
      skills: ['Git', 'Google Analytics', 'n8n'],
      icon: Settings
    },
    'Core Areas': {
      skills: ['Machine Learning', 'Agentic AI', 'Data Analytics', 'Web Development', 'Product Design', 'IoT', 'Digital Marketing', 'Project Management', 'Design Thinking', 'SEO'],
      icon: Layers
    }
  };

  return (
    <div className="min-h-screen transition-colors duration-500 overflow-x-hidden" style={{ color: 'rgb(var(--text-primary))' }}>
      <AnimatedBackground />
      <ScrollProgress />

      {/* Enhanced Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'backdrop-blur-2xl shadow-2xl' : 'backdrop-blur-sm'
      }`} style={{
        backgroundColor: scrolled ? 'rgba(var(--bg-primary), 0.9)' : 'rgba(var(--bg-primary), 0.3)',
        boxShadow: scrolled 
          ? '0 8px 32px rgba(var(--accent-interaction), 0.15), inset 0 -1px 0 rgba(var(--accent-interaction), 0.2)' 
          : '0 4px 16px rgba(0, 0, 0, 0.1)',
        borderBottom: scrolled ? '1px solid rgba(var(--accent-interaction), 0.2)' : '1px solid transparent'
      }}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo with polymorphic effect */}
            <div 
              className="flex items-center gap-3 group cursor-pointer relative"
              onClick={() => scrollToSection('home')}
            >
              <div className="relative transition-transform duration-300 group-hover:scale-110">
                <Hexagon 
                  className="w-8 h-8 transition-all duration-500 group-hover:rotate-180"
                  style={{ color: 'rgb(var(--accent-interaction))' }}
                />
                <Terminal 
                  className="w-4 h-4 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  style={{ color: 'rgb(var(--text-primary))' }}
                />
              </div>
              <span className="text-2xl font-bold transition-all duration-300 group-hover:tracking-wider" style={{ color: 'rgb(var(--text-primary))' }}>
                JSR
              </span>
            </div>
            
            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              {[
                { id: 'home', icon: Home },
                { id: 'about', icon: User },
                { id: 'skills', icon: Code },
                { id: 'projects', icon: Boxes },
                { id: 'experience', icon: Briefcase },
                { id: 'achievements', icon: Trophy },
                { id: 'contact', icon: Mail }
              ].map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`group capitalize transition-all duration-300 relative px-4 py-2 rounded-lg overflow-hidden flex items-center gap-2`}
                  style={{
                    color: activeSection === id ? 'rgb(var(--text-primary))' : 'rgb(var(--text-secondary))'
                  }}
                >
                  <Icon className="w-4 h-4" />
                  
                  {/* Active background with polymorphic shape */}
                  <div 
                    className={`absolute inset-0 transition-all duration-300 ${
                      activeSection === id ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                    }`}
                    style={{
                      background: 'linear-gradient(135deg, rgba(var(--accent-interaction), 0.15), rgba(var(--accent-visual), 0.15))',
                      borderRadius: '0.5rem',
                      border: '1px solid rgba(var(--accent-interaction), 0.3)'
                    }}
                  />
                  
                  <span className="relative z-10 transition-all duration-300 group-hover:scale-110">{id}</span>
                  
                  {/* Bottom indicator */}
                  <span 
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 transition-all duration-300 ${
                      activeSection === id 
                        ? 'w-3/4 opacity-100' 
                        : 'w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-100'
                    }`}
                    style={{ 
                      background: 'linear-gradient(90deg, transparent, rgb(var(--accent-interaction)), transparent)'
                    }}
                  />
                </button>
              ))}
              
              {/* Separator */}
              <div 
                className="w-px h-8 mx-2"
                style={{
                  background: 'linear-gradient(to bottom, transparent, rgba(var(--accent-visual), 0.5), transparent)'
                }}
              />
              
              {/* Mode Toggle */}
              <div className="relative">
                <div 
                  className="absolute -inset-2 rounded-full blur-lg opacity-50 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(135deg, rgba(var(--accent-interaction), 0.3), rgba(var(--accent-visual), 0.3))'
                  }}
                />
                <ModeToggle />
              </div>
            </div>
          </div>
        </div>
        
        {/* Animated glow line */}
        <div 
          className={`absolute bottom-0 left-0 right-0 h-px transition-all duration-500 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: 'linear-gradient(90deg, transparent, rgb(var(--accent-interaction)), rgb(var(--accent-visual)), transparent)'
          }}
        />
      </nav>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 p-4 rounded-full transition-all duration-500 group ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16 pointer-events-none'
        }`}
        style={{
          background: 'linear-gradient(135deg, rgb(var(--accent-interaction)), rgb(var(--accent-visual)))',
          boxShadow: '0 10px 30px rgba(var(--accent-interaction), 0.4)'
        }}
      >
        <ChevronUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform duration-300" style={{ color: 'rgb(var(--text-primary))' }} />
      </button>

      {/* Hero Section with Spline 3D */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        {/* Floating decorative icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div style={{ position: 'absolute', top: '10%', left: '10%' }}>
            <FloatingIcon Icon={Code2} delay={0} />
          </div>
          <div style={{ position: 'absolute', top: '20%', right: '15%' }}>
            <FloatingIcon Icon={Brain} delay={2} />
          </div>
          <div style={{ position: 'absolute', bottom: '20%', left: '8%' }}>
            <FloatingIcon Icon={Rocket} delay={4} />
          </div>
          <div style={{ position: 'absolute', bottom: '30%', right: '10%' }}>
            <FloatingIcon Icon={Database} delay={1} />
          </div>
          <div style={{ position: 'absolute', top: '40%', left: '5%' }}>
            <FloatingIcon Icon={Cpu} delay={3} />
          </div>
          <div style={{ position: 'absolute', top: '60%', right: '5%' }}>
            <FloatingIcon Icon={Network} delay={5} />
          </div>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          {/* Profile Image with polymorphic border */}
          <div className="mb-8 relative inline-block">
            <div 
              className="w-56 h-56 mx-auto rounded-full p-1 relative group transition-all duration-500 hover:rounded-3xl"
              style={{
                background: `linear-gradient(135deg, rgb(var(--accent-interaction)), rgb(var(--accent-visual)))`
              }}
            >
              <div className="w-full h-full rounded-full p-2 bg-[rgb(var(--bg-primary))] transition-all duration-500 group-hover:rounded-3xl">
                <img 
                  src={profileImage} 
                  alt="Janmejay Singh Rathore" 
                  className="w-full h-full rounded-full object-cover transition-all duration-500 group-hover:rounded-3xl"
                />
              </div>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-7xl mb-4 font-bold animate-fadeInUp" style={{ color: 'rgb(var(--text-primary))' }}>
            Janmejay Singh Rathore
          </h1>
          
          <p className="text-2xl md:text-3xl mb-6 font-medium" style={{ color: 'rgb(var(--accent-visual))' }}>
            <TypewriterText texts={[
              'AI & Data Science Undergraduate',
              'Machine Learning Engineer',
              'Full Stack Web Developer',
              'Data Analyst',
              'Digital Marketer'
            ]} />
          </p>
          
          <p className="text-xl mb-8 flex items-center justify-center gap-2 flex-wrap" style={{ color: 'rgb(var(--text-secondary))' }}>
            <Lightbulb className="w-5 h-5" />
            Innovation Enthusiast
            <span>•</span>
            <Target className="w-5 h-5" />
            Problem Solver
            <span>•</span>
            <Star className="w-5 h-5" />
            Tech Leader
          </p>
          
          {/* Contact Info Cards */}
          <div className="flex flex-wrap justify-center gap-4 text-sm mb-8">
            <div 
              className="flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 hover:scale-105 cursor-default"
              style={{
                backgroundColor: 'rgba(var(--bg-surface), 0.6)',
                borderColor: 'rgba(var(--text-primary), 0.1)',
                color: 'rgb(var(--text-secondary))'
              }}
            >
              <MapPin className="w-4 h-4" />
              Pune, Maharashtra
            </div>
            <div 
              className="flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 hover:scale-105 cursor-default"
              style={{
                backgroundColor: 'rgba(var(--bg-surface), 0.6)',
                borderColor: 'rgba(var(--text-primary), 0.1)',
                color: 'rgb(var(--text-secondary))'
              }}
            >
              <Phone className="w-4 h-4" />
              +91-76973 47683
            </div>
            <div 
              className="flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 hover:scale-105 cursor-default"
              style={{
                backgroundColor: 'rgba(var(--bg-surface), 0.6)',
                borderColor: 'rgba(var(--text-primary), 0.1)',
                color: 'rgb(var(--text-secondary))'
              }}
            >
              <Mail className="w-4 h-4" />
              janmejay24.official@gmail.com
            </div>
          </div>
          
          {/* CTA Buttons with enhanced styling */}
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="group relative px-8 py-3.5 rounded-lg overflow-hidden transition-all duration-300 hover:rounded-2xl hover:scale-105 flex items-center gap-2"
              style={{
                background: 'linear-gradient(135deg, rgb(var(--accent-interaction)), rgb(var(--accent-visual)))'
              }}
            >
              <Rocket className="w-5 h-5 relative group-hover:rotate-12 transition-transform duration-300" style={{ color: 'rgb(var(--text-primary))' }} />
              <span className="relative font-semibold" style={{ color: 'rgb(var(--text-primary))' }}>View Projects</span>
            </button>
            
            <a
              href="https://docs.google.com/document/d/18wDrS_78Opueu9Oy-PTTSAaIVM8e9fck/edit?usp=sharing&ouid=108338498767957209632&rtpof=true&sd=true"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-3.5 rounded-lg border-2 transition-all duration-300 hover:rounded-2xl hover:scale-105 font-semibold flex items-center gap-2"
              style={{
                borderColor: 'rgb(var(--accent-visual))',
                color: 'rgb(var(--accent-visual))',
                backgroundColor: 'rgba(var(--accent-visual), 0.1)'
              }}
            >
              <Eye className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              <span>View Resume</span>
            </a>
            
            <a
              href="https://drive.google.com/uc?export=download&id=1DXq_E82fBkVDuHhjnnaVEZct6UfwV0Cc"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-3.5 rounded-lg border-2 transition-all duration-300 hover:rounded-2xl hover:scale-105 font-semibold flex items-center gap-2"
              style={{
                borderColor: 'rgb(var(--accent-interaction))',
                color: 'rgb(var(--accent-interaction))',
                backgroundColor: 'rgba(var(--accent-interaction), 0.1)'
              }}
            >
              <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
              <span>Download CV</span>
            </a>
          </div>
          

        </div>
      </section>

      {/* About Section with enhanced layout */}
      <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-12">
            <User className="w-8 h-8" style={{ color: 'rgb(var(--accent-visual))' }} />
            <h2 className="text-5xl font-bold" style={{ color: 'rgb(var(--text-primary))' }}>
              About Me
            </h2>
          </div>
          
          {/* Career Objective with enhanced design */}
          <div className="group backdrop-blur-xl rounded-2xl p-8 mb-8 border transition-all duration-500 hover:rounded-3xl hover:scale-[1.02]" style={{
            backgroundColor: 'rgba(var(--bg-surface), 0.6)',
            borderColor: 'rgba(var(--text-primary), 0.08)',
            boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(var(--text-primary), 0.05)'
          }}>
            
            <div className="flex items-start gap-4">
              <div 
                className="p-4 rounded-xl transition-all duration-300 group-hover:scale-110"
                style={{
                  background: 'linear-gradient(135deg, rgba(var(--accent-interaction), 0.2), rgba(var(--accent-visual), 0.2))',
                  border: '1px solid rgba(var(--accent-visual), 0.3)'
                }}
              >
                <Target className="w-8 h-8" style={{ color: 'rgb(var(--accent-visual))' }} />
              </div>
              <div>
                <h3 className="text-2xl mb-4 font-semibold flex items-center gap-2" style={{ color: 'rgb(var(--text-primary))' }}>
                  Career Objective
                  <Sparkles className="w-5 h-5" style={{ color: 'rgb(var(--accent-visual))' }} />
                </h3>
                <p className="leading-relaxed" style={{ color: 'rgb(var(--text-secondary))' }}>
                  Aspiring AI/ML and Web Development intern with hands-on experience in building intelligent and user-centric applications. Passionate about developing innovative digital products that solve real-world problems. Dedicated, fast-learning team player aiming to contribute to AI, Web, IoT, or Digital Marketing-based innovation teams.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Education Card */}
            <div className="group backdrop-blur-xl rounded-2xl p-8 border transition-all duration-500 hover:rounded-3xl hover:scale-[1.02]" style={{
              backgroundColor: 'rgba(var(--bg-surface), 0.6)',
              borderColor: 'rgba(var(--text-primary), 0.08)',
              boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)'
            }}>
              <div className="flex items-start gap-4">
                <div 
                  className="p-4 rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"
                  style={{
                    background: 'linear-gradient(135deg, rgba(var(--accent-interaction), 0.2), rgba(var(--accent-visual), 0.2))',
                    border: '1px solid rgba(var(--accent-visual), 0.3)'
                  }}
                >
                  <GraduationCap className="w-8 h-8" style={{ color: 'rgb(var(--accent-visual))' }} />
                </div>
                <div>
                  <h3 className="text-2xl mb-4 font-semibold flex items-center gap-2" style={{ color: 'rgb(var(--text-primary))' }}>
                    Education
                    <BookOpen className="w-5 h-5" style={{ color: 'rgb(var(--accent-visual))' }} />
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg transition-all duration-300 hover:bg-[rgba(var(--accent-visual),0.05)]">
                      <p className="font-medium flex items-center gap-2" style={{ color: 'rgb(var(--text-primary))' }}>
                        <CheckCircle2 className="w-4 h-4" style={{ color: 'rgb(var(--accent-interaction))' }} />
                        D.Y. Patil College of Engineering, Pune
                      </p>
                      <p className="text-sm mt-1" style={{ color: 'rgb(var(--text-secondary))' }}>B.Tech – AI & Data Science (2024 – 2028)</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Star className="w-4 h-4 fill-current" style={{ color: 'rgb(var(--accent-visual))' }} />
                        <p className="font-semibold" style={{ color: 'rgb(var(--accent-visual))' }}>CGPA: 9.66/10 | Class Rank: 1</p>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg transition-all duration-300 hover:bg-[rgba(var(--accent-visual),0.05)]">
                      <p className="font-medium flex items-center gap-2" style={{ color: 'rgb(var(--text-primary))' }}>
                        <CheckCircle2 className="w-4 h-4" style={{ color: 'rgb(var(--accent-interaction))' }} />
                        The Aditya Birla Public School, Khor
                      </p>
                      <p className="text-sm mt-1" style={{ color: 'rgb(var(--text-secondary))' }}>Class XII (PCM) – 89.4%</p>
                      <p className="text-sm" style={{ color: 'rgb(var(--text-secondary))' }}>Class X – 97.2% (School Topper) 🏆</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hobbies Card */}
            <div className="group backdrop-blur-xl rounded-2xl p-8 border transition-all duration-500 hover:rounded-3xl hover:scale-[1.02]" style={{
              backgroundColor: 'rgba(var(--bg-surface), 0.6)',
              borderColor: 'rgba(var(--text-primary), 0.08)',
              boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)'
            }}>
              <div className="flex items-start gap-4">
                <div 
                  className="p-4 rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"
                  style={{
                    background: 'linear-gradient(135deg, rgba(var(--accent-interaction), 0.2), rgba(var(--accent-visual), 0.2))',
                    border: '1px solid rgba(var(--accent-visual), 0.3)'
                  }}
                >
                  <Heart className="w-8 h-8" style={{ color: 'rgb(var(--accent-visual))' }} />
                </div>
                <div>
                  <h3 className="text-2xl mb-4 font-semibold flex items-center gap-2" style={{ color: 'rgb(var(--text-primary))' }}>
                    Hobbies & Interests
                    <Coffee className="w-5 h-5" style={{ color: 'rgb(var(--accent-visual))' }} />
                  </h3>
                  <div className="space-y-3" style={{ color: 'rgb(var(--text-secondary))' }}>
                    <p className="flex items-center gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-[rgba(var(--accent-visual),0.05)] hover:translate-x-2">
                      <Lightbulb className="w-5 h-5" style={{ color: 'rgb(var(--accent-interaction))' }} />
                      Active learner
                    </p>
                    <p className="flex items-center gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-[rgba(var(--accent-visual),0.05)] hover:translate-x-2">
                      <Activity className="w-5 h-5" style={{ color: 'rgb(var(--accent-interaction))' }} />
                      Sports & Fitness
                    </p>
                    <p className="flex items-center gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-[rgba(var(--accent-visual),0.05)] hover:translate-x-2">
                      <Palette className="w-5 h-5" style={{ color: 'rgb(var(--accent-interaction))' }} />
                      Music
                    </p>
                    <p className="flex items-center gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-[rgba(var(--accent-visual),0.05)] hover:translate-x-2">
                      <Rocket className="w-5 h-5" style={{ color: 'rgb(var(--accent-interaction))' }} />
                      Exploring emerging tech trends
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section with enhanced animations */}
      <section id="skills" className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <div className="flex items-center justify-center gap-3 mb-12">
            <Code className="w-8 h-8" style={{ color: 'rgb(var(--accent-visual))' }} />
            <h2 className="text-5xl font-bold" style={{ color: 'rgb(var(--text-primary))' }}>
              Technical Skills
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skillsData).map(([category, data], index) => {
              const IconComponent = data.icon;
              return (
                <div 
                  key={category} 
                  className="group backdrop-blur-xl rounded-2xl p-8 border transition-all duration-500 hover:rounded-3xl hover:scale-[1.02]"
                  style={{
                    backgroundColor: 'rgba(var(--bg-surface), 0.6)',
                    borderColor: 'rgba(var(--text-primary), 0.08)',
                    boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(var(--text-primary), 0.05)',
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  
                  <div className="flex items-center gap-3 mb-6">
                    <div 
                      className="p-3 rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-12"
                      style={{
                        background: 'linear-gradient(135deg, rgba(var(--accent-interaction), 0.2), rgba(var(--accent-visual), 0.2))',
                        border: '1px solid rgba(var(--accent-visual), 0.3)'
                      }}
                    >
                      <IconComponent className="w-6 h-6" style={{ color: 'rgb(var(--accent-visual))' }} />
                    </div>
                    <h3 className="text-2xl font-semibold" style={{ color: 'rgb(var(--text-primary))' }}>{category}</h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
                    {data.skills.map((skill, idx) => (
                      <span
                        key={skill}
                        className="px-4 py-2 rounded-full border transition-all duration-300 font-mono text-sm cursor-default hover:scale-110 hover:-translate-y-1"
                        style={{
                          color: 'rgb(var(--accent-visual))',
                          backgroundColor: 'rgba(var(--accent-visual), 0.1)',
                          borderColor: 'rgba(var(--accent-visual), 0.2)',
                          animation: `skillFadeIn 0.5s ease-out ${idx * 0.05}s both`,
                          boxShadow: '0 2px 10px rgba(var(--accent-visual), 0.1)'
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Section with enhanced cards */}
      <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <div className="flex items-center justify-center gap-3 mb-12">
            <Boxes className="w-8 h-8" style={{ color: 'rgb(var(--accent-visual))' }} />
            <h2 className="text-5xl font-bold" style={{ color: 'rgb(var(--text-primary))' }}>
              Featured Projects
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ExplodingProjectCard
                key={index}
                project={project}
                delay={index * 100}
                dataProject={project.dataProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section with enhanced timeline */}
      <section id="experience" className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-5xl mx-auto w-full">
          <div className="flex items-center justify-center gap-3 mb-12">
            <Briefcase className="w-8 h-8" style={{ color: 'rgb(var(--accent-visual))' }} />
            <h2 className="text-5xl font-bold" style={{ color: 'rgb(var(--text-primary))' }}>
              Professional Experience
            </h2>
          </div>

          <div className="relative">
            {/* Animated timeline */}
            <div 
              className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5"
              style={{
                background: `linear-gradient(to bottom, rgb(var(--accent-visual)), rgba(var(--accent-visual), 0.5), transparent)`,
                boxShadow: '0 0 10px rgba(var(--accent-visual), 0.5)'
              }}
            />
            
            <div className="space-y-8">
              {experiences.map((exp, index) => {
                const IconComponent = exp.icon;
                return (
                  <div key={index} className="relative pl-0 md:pl-20 group">
                    {/* Timeline dot with pulse animation */}
                    <div 
                      className="absolute left-0 md:left-[1.875rem] top-8 w-3 h-3 rounded-full"
                      style={{
                        backgroundColor: 'rgb(var(--accent-visual))',
                        animation: 'pulse 2s ease-in-out infinite'
                      }}
                    />
                    
                    <div className="backdrop-blur-xl rounded-2xl p-6 border transition-all duration-500 hover:rounded-3xl hover:scale-[1.02] hover:-translate-x-2" style={{
                      backgroundColor: 'rgba(var(--bg-surface), 0.6)',
                      borderColor: 'rgba(var(--text-primary), 0.08)',
                      boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)'
                    }}>
                      
                      <div className="flex items-start gap-4">
                        <div 
                          className="p-3 rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-12"
                          style={{
                            background: 'linear-gradient(135deg, rgba(var(--accent-interaction), 0.2), rgba(var(--accent-visual), 0.2))',
                            border: '1px solid rgba(var(--accent-visual), 0.3)'
                          }}
                        >
                          <IconComponent className="w-6 h-6" style={{ color: 'rgb(var(--accent-visual))' }} />
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-wrap justify-between items-start mb-2 gap-2">
                            <h3 className="text-2xl font-semibold" style={{ color: 'rgb(var(--text-primary))' }}>{exp.title}</h3>
                            <span 
                              className="text-sm px-3 py-1 rounded-full border font-mono flex items-center gap-1"
                              style={{
                                color: 'rgb(var(--accent-visual))',
                                backgroundColor: 'rgba(var(--accent-visual), 0.1)',
                                borderColor: 'rgba(var(--accent-visual), 0.2)'
                              }}
                            >
                              <Calendar className="w-3 h-3" />
                              {exp.period}
                            </span>
                          </div>
                          <p className="mb-3 font-medium flex items-center gap-2" style={{ color: 'rgb(var(--accent-interaction))' }}>
                            <Briefcase className="w-4 h-4" />
                            {exp.company}
                          </p>
                          <p className="leading-relaxed" style={{ color: 'rgb(var(--text-secondary))' }}>{exp.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section with enhanced cards */}
      <section id="achievements" className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <div className="flex items-center justify-center gap-3 mb-12">
            <Trophy className="w-8 h-8" style={{ color: 'rgb(var(--accent-visual))' }} />
            <h2 className="text-5xl font-bold" style={{ color: 'rgb(var(--text-primary))' }}>
              Achievements & Certifications
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Achievements */}
            <div className="group backdrop-blur-xl rounded-2xl p-8 border transition-all duration-500 hover:rounded-3xl hover:scale-[1.02]" style={{
              backgroundColor: 'rgba(var(--bg-surface), 0.6)',
              borderColor: 'rgba(var(--text-primary), 0.08)',
              boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)'
            }}>
              <div className="flex items-center gap-3 mb-6">
                <div 
                  className="p-3 rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-12"
                  style={{
                    background: 'linear-gradient(135deg, rgba(var(--accent-interaction), 0.2), rgba(var(--accent-visual), 0.2))',
                    border: '1px solid rgba(var(--accent-visual), 0.3)'
                  }}
                >
                  <Trophy className="w-6 h-6" style={{ color: 'rgb(var(--accent-visual))' }} />
                </div>
                <h3 className="text-2xl font-semibold" style={{ color: 'rgb(var(--text-primary))' }}>Achievements</h3>
              </div>
              <div className="space-y-4">
                {achievements.map((achievement, index) => {
                  const IconComponent = achievement.icon;
                  return (
                    <div key={index} className="flex items-start gap-3 p-4 rounded-lg transition-all duration-300 hover:bg-[rgba(var(--accent-visual),0.05)] hover:translate-x-2">
                      <div 
                        className="p-2 rounded-lg"
                        style={{
                          background: 'rgba(var(--accent-visual), 0.1)',
                          border: '1px solid rgba(var(--accent-visual), 0.2)'
                        }}
                      >
                        <IconComponent className="w-5 h-5" style={{ color: 'rgb(var(--accent-visual))' }} />
                      </div>
                      <p className="pt-1" style={{ color: 'rgb(var(--text-secondary))' }}>{achievement.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Certifications */}
            <div className="group backdrop-blur-xl rounded-2xl p-8 border transition-all duration-500 hover:rounded-3xl hover:scale-[1.02]" style={{
              backgroundColor: 'rgba(var(--bg-surface), 0.6)',
              borderColor: 'rgba(var(--text-primary), 0.08)',
              boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)'
            }}>
              <div className="flex items-center gap-3 mb-6">
                <div 
                  className="p-3 rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-12"
                  style={{
                    background: 'linear-gradient(135deg, rgba(var(--accent-interaction), 0.2), rgba(var(--accent-visual), 0.2))',
                    border: '1px solid rgba(var(--accent-visual), 0.3)'
                  }}
                >
                  <ShieldCheck className="w-6 h-6" style={{ color: 'rgb(var(--accent-visual))' }} />
                </div>
                <h3 className="text-2xl font-semibold" style={{ color: 'rgb(var(--text-primary))' }}>Certifications</h3>
              </div>
              <div className="space-y-3">
                {certifications.map((cert, index) => {
                  const IconComponent = cert.icon;
                  return (
                    <div key={index} className="flex items-start gap-3 p-4 rounded-lg transition-all duration-300 hover:bg-[rgba(var(--accent-visual),0.05)] hover:translate-x-2">
                      <div 
                        className="p-2 rounded-lg flex-shrink-0"
                        style={{
                          background: 'rgba(var(--accent-interaction), 0.1)',
                          border: '1px solid rgba(var(--accent-interaction), 0.2)'
                        }}
                      >
                        <IconComponent className="w-4 h-4" style={{ color: 'rgb(var(--accent-interaction))' }} />
                      </div>
                      <p className="text-sm leading-relaxed pt-1" style={{ color: 'rgb(var(--text-secondary))' }}>{cert.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section with enhanced form */}
      <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto w-full">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Mail className="w-8 h-8" style={{ color: 'rgb(var(--accent-visual))' }} />
            <h2 className="text-5xl font-bold" style={{ color: 'rgb(var(--text-primary))' }}>
              Let's Connect
            </h2>
          </div>
          <p className="text-center text-lg mb-12 flex items-center justify-center gap-2" style={{ color: 'rgb(var(--text-secondary))' }}>
            <Rocket className="w-5 h-5" />
            Open to opportunities, collaborations, and innovative projects
          </p>

          <div className="group backdrop-blur-xl rounded-2xl p-8 border transition-all duration-500 hover:rounded-3xl hover:scale-[1.01]" style={{
            backgroundColor: 'rgba(var(--bg-surface), 0.6)',
            borderColor: 'rgba(var(--text-primary), 0.08)',
            boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)'
          }}>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl mb-6 font-semibold flex items-center gap-2" style={{ color: 'rgb(var(--text-primary))' }}>
                  <Phone className="w-6 h-6" style={{ color: 'rgb(var(--accent-visual))' }} />
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 rounded-lg transition-all duration-300 hover:bg-[rgba(var(--accent-visual),0.05)]">
                    <div 
                      className="p-3 rounded-lg"
                      style={{
                        background: 'rgba(var(--accent-visual), 0.1)',
                        border: '1px solid rgba(var(--accent-visual), 0.2)'
                      }}
                    >
                      <MapPin className="w-5 h-5" style={{ color: 'rgb(var(--accent-visual))' }} />
                    </div>
                    <div>
                      <p className="text-sm" style={{ color: 'rgb(var(--text-secondary))' }}>Location</p>
                      <p style={{ color: 'rgb(var(--text-primary))' }}>Pune, Maharashtra</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-lg transition-all duration-300 hover:bg-[rgba(var(--accent-visual),0.05)]">
                    <div 
                      className="p-3 rounded-lg"
                      style={{
                        background: 'rgba(var(--accent-visual), 0.1)',
                        border: '1px solid rgba(var(--accent-visual), 0.2)'
                      }}
                    >
                      <Phone className="w-5 h-5" style={{ color: 'rgb(var(--accent-visual))' }} />
                    </div>
                    <div>
                      <p className="text-sm" style={{ color: 'rgb(var(--text-secondary))' }}>Phone</p>
                      <a 
                        href="tel:+917697347683" 
                        className="hover:underline transition-colors flex items-center gap-1"
                        style={{ color: 'rgb(var(--accent-interaction))' }}
                      >
                        +91-76973 47683
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-lg transition-all duration-300 hover:bg-[rgba(var(--accent-visual),0.05)]">
                    <div 
                      className="p-3 rounded-lg"
                      style={{
                        background: 'rgba(var(--accent-visual), 0.1)',
                        border: '1px solid rgba(var(--accent-visual), 0.2)'
                      }}
                    >
                      <Mail className="w-5 h-5" style={{ color: 'rgb(var(--accent-visual))' }} />
                    </div>
                    <div>
                      <p className="text-sm" style={{ color: 'rgb(var(--text-secondary))' }}>Email</p>
                      <a 
                        href="mailto:janmejay24.official@gmail.com" 
                        className="hover:underline transition-colors break-all flex items-center gap-1"
                        style={{ color: 'rgb(var(--accent-interaction))' }}
                      >
                        janmejay24.official@gmail.com
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <p className="text-sm mb-4 flex items-center gap-2" style={{ color: 'rgb(var(--text-secondary))' }}>
                    <Share2 className="w-4 h-4" />
                    Connect on Social
                  </p>
                  <div className="flex gap-4">
                    <a
                      href="https://linkedin.com/in/janmejay-singh-rathore"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/social p-4 rounded-full border-2 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                      style={{
                        borderColor: 'rgba(var(--accent-visual), 0.3)',
                        backgroundColor: 'rgba(var(--accent-visual), 0.05)'
                      }}
                      title="LinkedIn"
                    >
                      <Linkedin className="w-6 h-6 group-hover/social:scale-110 transition-transform duration-300" style={{ color: 'rgb(var(--accent-visual))' }} />
                    </a>
                    <a
                      href="https://github.com/JSR2406"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/social p-4 rounded-full border-2 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                      style={{
                        borderColor: 'rgba(var(--accent-visual), 0.3)',
                        backgroundColor: 'rgba(var(--accent-visual), 0.05)'
                      }}
                      title="GitHub"
                    >
                      <Github className="w-6 h-6 group-hover/social:scale-110 transition-transform duration-300" style={{ color: 'rgb(var(--accent-visual))' }} />
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl mb-6 font-semibold flex items-center gap-2" style={{ color: 'rgb(var(--text-primary))' }}>
                  <Send className="w-6 h-6" style={{ color: 'rgb(var(--accent-visual))' }} />
                  Send a Message
                </h3>
                <MorphingButton />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="relative py-12 px-6 border-t overflow-hidden" style={{
        borderColor: 'rgba(var(--text-primary), 0.1)'
      }}>
        {/* Animated background gradient */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(circle at center, rgba(var(--accent-visual), 0.1), transparent)'
          }}
        />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center space-y-6">
            {/* Logo and tagline */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <Hexagon className="w-8 h-8" style={{ color: 'rgb(var(--accent-interaction))' }} />
              <p className="text-xl font-bold" style={{ color: 'rgb(var(--text-primary))' }}>
                Janmejay Singh Rathore
              </p>
            </div>
            
            <p className="flex items-center justify-center gap-2" style={{ color: 'rgb(var(--text-secondary))' }}>
              <Code className="w-4 h-4" />
              © 2025 All rights reserved. Built with React & TypeScript.
            </p>
            
            <div className="flex items-center justify-center gap-2 text-sm" style={{ color: 'rgba(var(--text-secondary), 0.6)' }}>
              <Rocket className="w-4 h-4" />
              Designed with passion for innovation
              <Sparkles className="w-4 h-4" />
            </div>
            
            {/* Quick Links */}
            <div className="flex items-center justify-center gap-6 pt-6 flex-wrap">
              <a 
                href="#home" 
                className="flex items-center gap-2 transition-colors duration-300 hover:text-[rgb(var(--accent-interaction))]"
                style={{ color: 'rgb(var(--text-secondary))' }}
              >
                <Home className="w-4 h-4" />
                Home
              </a>
              <a 
                href="#projects" 
                className="flex items-center gap-2 transition-colors duration-300 hover:text-[rgb(var(--accent-interaction))]"
                style={{ color: 'rgb(var(--text-secondary))' }}
              >
                <Boxes className="w-4 h-4" />
                Projects
              </a>
              <a 
                href="#contact" 
                className="flex items-center gap-2 transition-colors duration-300 hover:text-[rgb(var(--accent-interaction))]"
                style={{ color: 'rgb(var(--text-secondary))' }}
              >
                <Mail className="w-4 h-4" />
                Contact
              </a>
            </div>
          </div>
        </div>
        
        {/* Bottom gradient line */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, rgb(var(--accent-interaction)), rgb(var(--accent-visual)), transparent)'
          }}
        />
      </footer>

      {/* Enhanced Keyframe Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }

        @keyframes floatParticle {
          0%, 100% { 
            transform: translate(0, 0) scale(1); 
            opacity: 0.3;
          }
          25% { 
            transform: translate(20px, -20px) scale(1.2); 
            opacity: 0.6;
          }
          50% { 
            transform: translate(0, -40px) scale(0.8); 
            opacity: 0.4;
          }
          75% { 
            transform: translate(-20px, -20px) scale(1.1); 
            opacity: 0.5;
          }
        }

        @keyframes floatRandom {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(30px, -30px) rotate(90deg); }
          50% { transform: translate(0, -60px) rotate(180deg); }
          75% { transform: translate(-30px, -30px) rotate(270deg); }
        }

        @keyframes borderRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes tagFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes skillFadeIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes pulse {
          0%, 100% { 
            opacity: 1;
            transform: scale(1);
          }
          50% { 
            opacity: 0.7;
            transform: scale(1.1);
          }
        }

        @keyframes ping {
          75%, 100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }

        /* Smooth scroll */
        html {
          scroll-behavior: smooth;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: rgb(var(--bg-primary));
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, rgb(var(--accent-interaction)), rgb(var(--accent-visual)));
          border-radius: 5px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, rgb(var(--accent-visual)), rgb(var(--accent-interaction)));
        }
      `}</style>
    </div>
  );
}
