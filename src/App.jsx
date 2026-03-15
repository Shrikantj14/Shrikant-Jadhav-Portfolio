import React, { useState, useEffect } from 'react';
import { Moon, Sun, Github, Linkedin, Mail, ExternalLink, ChevronDown, MapPin, Phone, Code, Database, BrainCircuit, Terminal, Braces, Infinity, Menu, X } from 'lucide-react';
import './index.css';

function App() {
  const [theme, setTheme] = useState('dark');
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Check local storage or system preference on mount
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      setTheme('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 3000);
      return;
    }
    // Simulate API call
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormStatus(''), 5000);
    }, 1500);
  };

  return (
    <>
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <nav className={scrolled ? 'scrolled' : ''}>
        <div className="container nav-content">
          <div className="logo" onClick={() => scrollToSection('home')} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'var(--gradient-1)',
              color: 'white',
              boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)'
            }}>
              <Infinity size={24} color="white" />
            </div>
            {/* <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
              <span style={{ fontSize: '1.4rem', fontWeight: '900', letterSpacing: '1px' }}>SJ</span>
              <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '2px' }}>Farming</span>
            </div> */}
          </div>

          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            <span className="nav-link" onClick={() => scrollToSection('about')}>About</span>
            <span className="nav-link" onClick={() => scrollToSection('experience')}>Experience</span>
            <span className="nav-link" onClick={() => scrollToSection('projects')}>Projects</span>
            <span className="nav-link" onClick={() => scrollToSection('skills')}>Skills</span>
            <span className="nav-link" onClick={() => scrollToSection('contact')}>Contact</span>
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero container">
          <div className="hero-content">
            <div className="hero-text animate-slide-up">
              <h3>Hello, I'm</h3>
              <h1>Shrikant <span className="highlight">Jadhav</span></h1>
              <p>MERN Stack Developer | Data Science | AI & ML Developer</p>
              <div className="cta-group">
                <a onClick={() => scrollToSection('contact')} className="btn btn-primary">
                  Get In Touch
                </a>
                <a href="https://www.linkedin.com/in/shrikant-jadhav14" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  <Linkedin size={20} /> LinkedIn
                </a>
                <a href="https://github.com/shrikantj14" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.8rem', width: 'auto' }} aria-label="GitHub">
                  <Github size={20} />
                </a>
              </div>
            </div>
            <div className="hero-image-container animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="hero-blob"></div>
              {/* Using a placeholder aesthetic image since actual image isn't available */}
              <img
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Shrikant Jadhav Workspace"
                className="hero-image"
              />
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="container">
          <h2 className="section-title">About Me</h2>
          <div className="glass" style={{ padding: '3rem' }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', lineHeight: '1.8' }}>
              Hello! I'm passionate about <strong>data</strong>, excited to dive into <strong>AI</strong>, and currently honing my skills in <strong>Front-End Development</strong>. With a strong foundation in Artificial Intelligence and Data Science from AISSMS Institute of Information Technology, I build intelligent and robust web solutions.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
              <div>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--accent)' }}>
                  <BrainCircuit size={24} /> Curiosity
                </h3>
                <p>I love learning and staying ahead in tech, constantly exploring modern architectural patterns, Gen AI applications, and optimized workflows.</p>
              </div>
              <div>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--accent)' }}>
                  <Braces size={24} /> Collaboration
                </h3>
                <p>I thrive in team environments. Communication and shared goals are the backbone of any application I construct.</p>
              </div>
              <div>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--accent)' }}>
                  <Terminal size={24} /> Growth
                </h3>
                <p>I see challenges as opportunities to improve, whether it's refining an algorithmic model or perfecting a React component layout.</p>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="container">
          <h2 className="section-title">Experience</h2>
          <div className="timeline">
            {/* LTM */}
            <div className="timeline-item glass">
              <div className="timeline-icon"><Terminal size={20} /></div>
              <div className="timeline-content">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                  <div>
                    <div className="timeline-date">Mar 2026 - Present</div>
                    <h3 className="timeline-title">Software Engineer</h3>
                    <div className="timeline-subtitle">LTM | Pune City, Maharashtra, India (Hybrid)</div>
                  </div>

                  <div>
                    <div className="timeline-date">Nov 2025 - Mar 2026</div>
                    <h3 className="timeline-title">MERN Stack Developer Trainee</h3>
                    <div className="timeline-subtitle">LTM | Bhubaneswar, Odisha, India (On-site)</div>
                  </div>

                </div>
              </div>
            </div>
            {/* iMocha */}
            <div className="timeline-item glass">
              <div className="timeline-icon"><Code size={20} /></div>
              <div className="timeline-content">
                <div className="timeline-date">October 2024 - Present</div>
                <h3 className="timeline-title">Technical Prompt Intern & Data Science Intern</h3>
                <div className="timeline-subtitle">iMocha | Pune, Maharashtra</div>
                <p>Developing diverse, high-quality assessment content (MCQs, coding, concept-based) for global clients like Capgemini, LTI Mindtree, and UpGrad. Leveraging prompt engineering and AI-driven compliance checks to enhance test accuracy, scalability, and client satisfaction.</p>
              </div>
            </div>

            {/* BeatRoute */}
            <div className="timeline-item glass">
              <div className="timeline-icon"><BrainCircuit size={20} /></div>
              <div className="timeline-content">
                <div className="timeline-date">April 2025 - June 2025</div>
                <h3 className="timeline-title">AI Intern</h3>
                <div className="timeline-subtitle">BeatRoute</div>
                <p>Engineered agentic AI copilots using LLMs and automation tools to streamline sales workflows, boost field productivity, and enhance decision-making.</p>
              </div>
            </div>

            {/* EY */}
            <div className="timeline-item glass">
              <div className="timeline-icon"><Database size={20} /></div>
              <div className="timeline-content">
                <div className="timeline-date">February 2024 - April 2024</div>
                <h3 className="timeline-title">Data Analyst Intern</h3>
                <div className="timeline-subtitle">EY - GDS | Pune District</div>
                <p>Developed a customer segmentation and recommendation system using K-Means clustering, enabling targeted marketing and significantly improving customer engagement.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="container">
          <h2 className="section-title">Projects</h2>
          <div className="projects-grid">
            {/* Green Garden */}
            <div className="project-card glass">
              <div className="project-img-wrapper" style={{ background: 'var(--gradient-1)' }}>
                <img src="/green_garden.png" alt="Green Garden Platform" className="project-img" style={{ opacity: 0.9 }} />
              </div>
              <div className="project-info">
                <h3 className="project-title">Green Garden - Full-Stack E-Commerce</h3>
                <h5 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>Associated with LTM | Jan 2026 – Feb 2026</h5>
                <p className="project-desc">Developed Green Garden, a comprehensive e-commerce platform tailored for plant lovers. Features dynamic product catalog, intuitive cart, secure checkout, reviews, and role-based access control (Admin/User).</p>
                <div className="project-tags">
                  <span className="tag">React.js</span>
                  <span className="tag">Node.js</span>
                  <span className="tag">MongoDB</span>
                  <span className="tag">Express</span>
                </div>
              </div>
            </div>
            {/* Proj 1 */}
            <div className="project-card glass">
              <div className="project-img-wrapper">
                <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Learning Platform" className="project-img" />
              </div>
              <div className="project-info">
                <h3 className="project-title">AI-Powered Personalized Learning</h3>
                <p className="project-desc">Developed an AI-driven system customizing learning paths using NLP and ML, increasing user engagement by 40% and reducing dropout rates by 25%.</p>
                <div className="project-tags">
                  <span className="tag">NLP</span>
                  <span className="tag">Machine Learning</span>
                  <span className="tag">Python</span>
                </div>
              </div>
            </div>

            {/* Proj 2 */}
            <div className="project-card glass">
              <div className="project-img-wrapper">
                <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Maintenance System" className="project-img" />
              </div>
              <div className="project-info">
                <h3 className="project-title">Predictive Maintenance System</h3>
                <p className="project-desc">Built a machine learning model to forecast industrial equipment failures from sensor data, reducing downtime by 30% and saving $500k annually.</p>
                <div className="project-tags">
                  <span className="tag">Predictive Analytics</span>
                  <span className="tag">Python</span>
                  <span className="tag">Data Science</span>
                </div>
              </div>
            </div>

            {/* Proj 3 */}
            <div className="project-card glass">
              <div className="project-img-wrapper">
                <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Chatbot" className="project-img" />
              </div>
              <div className="project-info">
                <h3 className="project-title">AI Driven Customer Support Chatbot</h3>
                <p className="project-desc">Engineered an NLP-based chatbot integrated with CRM to automate 60% of queries, improving customer satisfaction by 20%.</p>
                <div className="project-tags">
                  <span className="tag">NLP</span>
                  <span className="tag">LLM Integration</span>
                  <span className="tag">MERN Stack</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="container">
          <h2 className="section-title">Top Skills</h2>
          <div className="skills-grid">
            {[
              "Python", "MERN Stack", "React Router", "Agentic AI",
              "Machine Learning", "NLP", "Power BI", "SQL / DB Mgmt",
              "Generative AI", "Multi-Agent Systems", "JWT & RBAC", "Git"
            ].map((skill, index) => (
              <div key={index} className="skill-card glass">
                <div className="skill-icon">
                  <Braces size={32} />
                </div>
                <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>{skill}</h4>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-wrapper glass p-0" style={{ overflow: 'hidden' }}>
            <div style={{ padding: '3rem' }} className="contact-info">
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Let's connect!</h3>
              <p style={{ marginBottom: '2rem' }}>I'm always open to discussing web development, AI projects, or data science opportunities. Feel free to reach out to me.</p>

              <div className="contact-item">
                <div className="contact-icon"><Mail size={24} /></div>
                <div className="contact-text">
                  <h4>Email</h4>
                  <p>shrikantjadhav.ai@gmail.com</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon"><Phone size={24} /></div>
                <div className="contact-text">
                  <h4>Phone</h4>
                  <p>+91 8149085820</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon"><MapPin size={24} /></div>
                <div className="contact-text">
                  <h4>Location</h4>
                  <p>Pune, Maharashtra, India</p>
                </div>
              </div>
            </div>

            <div style={{ background: 'var(--bg-secondary)', position: 'relative' }}>
              {formStatus === 'success' && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '1rem', background: 'rgba(16, 185, 129, 0.2)', color: '#10b981', textAlign: 'center', borderBottom: '1px solid rgba(16, 185, 129, 0.4)', fontWeight: '600' }}>
                  Message sent successfully! I'll get back to you soon.
                </div>
              )}
              {formStatus === 'error' && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '1rem', background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444', textAlign: 'center', borderBottom: '1px solid rgba(239, 68, 68, 0.4)', fontWeight: '600' }}>
                  Please fill out all fields before sending.
                </div>
              )}
              <form className="contact-form" onSubmit={handleFormSubmit} style={{ paddingTop: formStatus ? '4rem' : '2.5rem' }}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" className="form-control" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" className="form-control" placeholder="Your Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" className="form-control" placeholder="Your Message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', justifyContent: 'center' }} disabled={formStatus === 'sending'}>
                  {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p>© {new Date().getFullYear()} Shrikant Jadhav. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
            <a href="https://www.linkedin.com/in/shrikant-jadhav14" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', transition: 'var(--transition)' }}>
              <Linkedin size={20} />
            </a>
            <a href="https://github.com/shrikantj14" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', transition: 'var(--transition)' }}>
              <Github size={20} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
