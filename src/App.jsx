import React, { useState, useEffect } from 'react';
import { Mail, Phone, Linkedin, MapPin, Calendar, Award, Code, Globe, Shield, Database, ChevronLeft, ChevronRight, Menu, X, BookOpen, Briefcase, User, DollarSign, Clock, Users, Laptop, Languages } from 'lucide-react';

function App() {
  const [currentSkill, setCurrentSkill] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('en');

  const translations = {
    en: {
      nav: {
        home: 'Home',
        consulting: 'Consulting',
        freelance: 'Freelance'
      },
      home: {
        title: 'Hector David Peralta Ramirez',
        subtitle: 'Cybersecurity & AI Student',
        location: 'Prague, Czech Republic',
        linkedin: 'LinkedIn Profile',
        technicalExpertise: 'Technical Expertise',
        education: 'Education',
        currentEducation: {
          university: 'Prague City University',
          degree: 'BSc Computing with a focus on Cybersecurity',
          period: '2023 - Present (Expected graduation in 2026)',
          location: 'Prague, Czech Republic'
        },
        previousEducation: {
          university: 'Universidad Panamericana',
          degree: 'Courses of Engineering in Artificial Intelligence',
          period: '2021 - 2023',
          location: 'Mexico City, Mexico'
        },
        additionalSkills: 'Additional Skills',
        certifications: 'Certifications',
        languages: 'Languages',
        professionalEnglish: 'Professional English',
        nativeSpanish: 'Native Spanish',
        softSkills: 'Soft Skills',
        achievements: 'Achievements',
        internationalScholarship: 'International Scholarship',
        scholarshipDescription: 'Received a scholarship in Prague thanks to a professor\'s recommendation letter showing abilities and academic potential.',
        projects: 'Projects',
        projectsData: [
          {
            title: "Markov Chain Simulation Script",
            description: "Using Markov chains, a Python script was made to model how humans and axolotls regenerate differently. Acknowledged as Prague City University's one of the best projects of the year for Programming Fundamentals.",
            githubUrl: "https://github.com/HectorPeralta12/MarkovChain_Axolot_Human"
          },
          {
            title: "Parking Management System",
            description: "A C++ application created to oversee a public parking lot. The system used a text file to confirm employee status and applied discounted prices accordingly.",
            githubUrl: "https://github.com/HectorPeralta12/Parking_system_cpp"
          },
          {
            title: "Astronomy Web Page",
            description: "A webpage depicting Mexican astronomy created using HTML, CSS, and JavaScript. Featured graphics and transitions for a visually pleasing presentation."
          },
          {
            title: "APA Citation Generator",
            description: "Personal app that automatically generates APA citations using the Java library Swing."
          },
          {
            title: "C Library",
            description: "Developed a custom C library from scratch, recreating standard functions to deepen understanding of low-level programming and memory management."
          }
        ],
        featured: 'Featured'
      },
      consulting: {
        title: 'Programming Consulting',
        subtitle: 'Learn programming fundamentals and discover if coding is right for you',
        classesTitle: 'Programming Classes',
        agesWelcome: 'Ages 10+ Welcome',
        features: [
          'Perfect for beginners aged 10 and up',
          '1-hour personalized sessions',
          'Learn basics that help in daily life',
          '$12 USD per class'
        ],
        whatYoullLearn: 'What You\'ll Learn:',
        learningPoints: [
          'Basic programming concepts and logic',
          'Problem-solving skills for everyday tasks',
          'Introduction to Python or C',
          'How to think like a programmer',
          'Discover if programming is your passion'
        ],
        pricePerClass: '$12 USD per class',
        availableSessions: 'Individual or small group sessions available',
        getStarted: 'Get Started Today',
        contactInfo: 'Contact Information',
        email: 'Email',
        phone: 'Phone/WhatsApp',
        whyChoose: 'Why Choose My Classes?',
        whyChoosePoints: [
          '✨ Patient, friendly teaching approach',
          '🎯 Customized lessons for your goals',
          '🚀 Real-world programming applications',
          '💡 Focus on practical, useful skills',
          '🌟 Help you discover your potential'
        ],
        readyToStart: 'Ready to start your programming journey?',
        contactToday: 'Contact Me Today'
      },
      freelance: {
        title: 'Freelance Services',
        subtitle: 'Custom software solutions tailored to your needs',
        services: [
          {
            title: "Web Development",
            description: "Professional websites that combine design, functionality, and performance.",
            price: "Starting at $250 USD"
          },
          {
            title: "Desktop Applications",
            description: "Custom desktop software solutions using C++, Java, or Python",
            price: "Starting at $100 USD"
          },
          {
            title: "Software Installation",
            description: "Remote support for installing and configuring apps, tools, or code on Windows/Linux.",
            price: "Starting at $20 USD"
          },
          {
            title: "Automation Scripts",
            description: "Python scripts to automate repetitive tasks and processes",
            price: "Starting at $50 USD"
          }
        ],
        learnMore: 'Learn More',
        readyToStart: 'Ready to Start Your Project?',
        readySubtitle: 'Let\'s discuss your ideas and bring them to life',
        whyWorkWithMe: 'Why Work With Me?',
        whyWorkPoints: [
          { icon: "🚀", text: "Fast delivery and reliable communication" },
          { icon: "💎", text: "High-quality, modern code practices" },
          { icon: "🔧", text: "Ongoing support and maintenance" },
          { icon: "💡", text: "Creative solutions for complex problems" },
          { icon: "📱", text: "Responsive and user-friendly designs" }
        ],
        contactForWork: 'Contact for Freelance Work',
        freeConsultation: 'Free consultation for all new projects!',
        discussRequirements: 'Let\'s discuss your requirements and timeline.'
      },
      softSkillsList: ['Problem-solving', 'Adaptability', 'Emotional Intelligence', 'Creativity', 'Time Management', 'Work Ethic', 'Attention to Detail']
    },
    es: {
      nav: {
        home: 'Inicio',
        consulting: 'Asesorías',
        freelance: 'Freelance'
      },
      home: {
        title: 'Hector David Peralta Ramirez',
        subtitle: 'Estudiante de Ciberseguridad e IA',
        location: 'Praga, República Checa',
        linkedin: 'Perfil de LinkedIn',
        technicalExpertise: 'Experiencia Técnica',
        education: 'Educación',
        currentEducation: {
          university: 'Universidad de la Ciudad de Praga',
          degree: 'Licenciatura en Computación con enfoque en Ciberseguridad',
          period: '2023 - Presente (Graduación esperada en 2026)',
          location: 'Praga, República Checa'
        },
        previousEducation: {
          university: 'Universidad Panamericana',
          degree: 'Cursos de Ingeniería en Inteligencia Artificial',
          period: '2021 - 2023',
          location: 'Ciudad de México, México'
        },
        additionalSkills: 'Habilidades Adicionales',
        certifications: 'Certificaciones',
        languages: 'Idiomas',
        professionalEnglish: 'Inglés Profesional',
        nativeSpanish: 'Español Nativo',
        softSkills: 'Habilidades Blandas',
        achievements: 'Logros',
        internationalScholarship: 'Beca Internacional',
        scholarshipDescription: 'Recibí una beca en Praga gracias a una carta de recomendación de un profesor que mostraba mis habilidades y potencial académico.',
        projects: 'Proyectos',
        projectsData: [
          {
            title: "Script de Simulación de Cadenas de Markov",
            description: "Usando cadenas de Markov, se creó un script de Python para modelar cómo los humanos y los axolotes se regeneran de manera diferente. Reconocido como uno de los mejores proyectos del año de la Universidad de la Ciudad de Praga para Fundamentos de Programación.",
            githubUrl: "https://github.com/HectorPeralta12/MarkovChain_Axolot_Human"
          },
          {
            title: "Sistema de Gestión de Estacionamiento",
            description: "Una aplicación de C++ creada para supervisar un estacionamiento público. El sistema utilizaba un archivo de texto para confirmar el estado de empleado y aplicaba precios con descuento en consecuencia.",
            githubUrl: "https://github.com/HectorPeralta12/Parking_system_cpp"
          },
          {
            title: "Página Web de Astronomía",
            description: "Una página web que representa la astronomía mexicana creada usando HTML, CSS y JavaScript. Presentaba gráficos y transiciones para una presentación visualmente atractiva."
          },
          {
            title: "Generador de Citas APA",
            description: "Aplicación personal que genera automáticamente citas APA usando la librería Swing de Java."
          },
          {
            title: "Librería de C",
            description: "Desarrollé una librería personalizada de C desde cero, recreando funciones estándar para profundizar la comprensión de programación de bajo nivel y gestión de memoria."
          }
        ],
        featured: 'Destacado'
      },
      consulting: {
        title: 'Asesorías de Programación',
        subtitle: 'Aprende los fundamentos de programación y descubre si la programación es para ti',
        classesTitle: 'Clases de Programación',
        agesWelcome: 'Edades 10+ Bienvenidas',
        features: [
          'Perfecto para principiantes de 10 años en adelante',
          'Sesiones personalizadas de 1 hora',
          'Aprende conceptos básicos útiles para la vida diaria',
          '$200 MXN por clase'
        ],
        whatYoullLearn: 'Lo que Aprenderás:',
        learningPoints: [
          'Conceptos básicos de programación y lógica',
          'Habilidades de resolución de problemas para tareas cotidianas',
          'Introducción a Python o C',
          'Cómo pensar como un programador',
          'Descubre si la programación es tu pasión'
        ],
        pricePerClass: '$200 MXN por clase',
        availableSessions: 'Sesiones individuales o en grupos pequeños disponibles',
        getStarted: 'Comienza Hoy',
        contactInfo: 'Información de Contacto',
        email: 'Correo',
        phone: 'Teléfono/WhatsApp',
        whyChoose: '¿Por qué Elegir Mis Clases?',
        whyChoosePoints: [
          '✨ Enfoque de enseñanza paciente y amigable',
          '🎯 Lecciones personalizadas para tus objetivos',
          '🚀 Aplicaciones de programación del mundo real',
          '💡 Enfoque en habilidades prácticas y útiles',
          '🌟 Te ayudo a descubrir tu potencial'
        ],
        readyToStart: '¿Listo para comenzar tu viaje en programación?',
        contactToday: 'Contáctame Hoy'
      },
      freelance: {
        title: 'Servicios Freelance',
        subtitle: 'Soluciones de software personalizadas adaptadas a tus necesidades',
        services: [
          {
            title: "Desarrollo Web",
            description: "Sitios web profesionales que combinan diseño, funcionalidad y rendimiento.",
            price: "Desde $4800 MXN"
          },
          {
            title: "Aplicaciones de Escritorio",
            description: "Soluciones de software de escritorio personalizadas usando C++, Java o Python",
            price: "Desde $1920 MXN"
          },
          {
            title: "Instalación del software",
            description: "Asistencia remota para instalar y configurar aplicaciones, herramientas o código en Windows/Linux.",
            price: "Desde $385 MXN"
          },
          {
            title: "Scripts de Automatización",
            description: "Scripts de Python para automatizar tareas y procesos repetitivos",
            price: "Desde $960 MXN"
          }
        ],
        learnMore: 'Saber Más',
        readyToStart: '¿Listo para Comenzar tu Proyecto?',
        readySubtitle: 'Discutamos tus ideas y démosles vida',
        whyWorkWithMe: '¿Por qué Trabajar Conmigo?',
        whyWorkPoints: [
          { icon: "🚀", text: "Entrega rápida y comunicación confiable" },
          { icon: "💎", text: "Prácticas de código modernas y de alta calidad" },
          { icon: "🔧", text: "Soporte y mantenimiento continuo" },
          { icon: "💡", text: "Soluciones creativas para problemas complejos" },
          { icon: "📱", text: "Diseños responsivos y fáciles de usar" }
        ],
        contactForWork: 'Contacto para Trabajo Freelance',
        freeConsultation: '¡Consulta gratuita para todos los proyectos nuevos!',
        discussRequirements: 'Discutamos tus requisitos y cronograma.'
      },
      softSkillsList: ['Resolución de problemas', 'Adaptabilidad', 'Inteligencia emocional', 'Creatividad', 'Gestión del tiempo', 'Ética de trabajo', 'Atención al detalle']
    }
  };

  const programmingLanguages = [
    { name: 'Python', icon: '🐍', level: 85, color: 'from-yellow-400 to-green-400' },
    { name: 'C++', icon: '⚡', level: 85, color: 'from-blue-400 to-purple-400' },
    { name: 'Java', icon: '☕', level: 80, color: 'from-red-400 to-orange-400' },
    { name: 'JavaScript', icon: '🌟', level: 50, color: 'from-yellow-400 to-yellow-600' },
    { name: 'SQL', icon: '🗄️', level: 70, color: 'from-cyan-400 to-blue-400' },
    { name: 'C', icon: '🔧', level: 80, color: 'from-gray-400 to-slate-400' },
    { name: 'Linux', icon: '🐧', level: 65, color: 'from-green-400 to-emerald-400' }
  ];

  const t = translations[language];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSkill((prev) => (prev + 1) % programmingLanguages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const nextSkill = () => {
    setCurrentSkill((prev) => (prev + 1) % programmingLanguages.length);
  };

  const prevSkill = () => {
    setCurrentSkill((prev) => (prev - 1 + programmingLanguages.length) % programmingLanguages.length);
  };

  const navItems = [
    { id: 'home', label: t.nav.home, icon: User },
    { id: 'consulting', label: t.nav.consulting, icon: BookOpen },
    { id: 'freelance', label: t.nav.freelance, icon: Briefcase }
  ];

  const renderLanguageSelector = () => (
    <div className="flex items-center space-x-2">
      <Languages className="text-gray-400" size={18} />
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="bg-gray-800/60 border border-gray-600 rounded-lg px-3 py-1 text-white text-sm focus:outline-none focus:border-cyan-400 transition-colors"
      >
        <option value="en">🇺🇸 English</option>
        <option value="es">🇲🇽 Español</option>
      </select>
    </div>
  );

  const renderNavbar = () => (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-xl border-b border-gray-700/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            <span className="text-white font-bold text-xl">Hector Peralta</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${activeSection === item.id
                    ? 'bg-gradient-to-r from-cyan-400 to-purple-400 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                    }`}
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            {renderLanguageSelector()}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center space-x-2 px-4 py-3 rounded-xl transition-all duration-300 ${activeSection === item.id
                  ? 'bg-gradient-to-r from-cyan-400 to-purple-400 text-white'
                  : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                  }`}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </button>
            ))}
            <div className="px-4 py-2">
              {renderLanguageSelector()}
            </div>
          </div>
        )}
      </div>
    </nav>
  );

  const renderHome = () => (
    <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      {/* Header Section */}
      <header className="bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 mb-8 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-500">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
            {t.home.title}
          </h1>
          <div className="relative">
            <p className="text-3xl text-cyan-400 mb-8 font-medium animate-bounce">
              {t.home.subtitle}
            </p>
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-lg blur opacity-25 animate-pulse"></div>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-gray-300">
            {[
              { icon: MapPin, text: t.home.location, color: "text-green-400" },
              { icon: Mail, text: "hectorperalta722@gmail.com", color: "text-blue-400" },
              { icon: Phone, text: "+420 721 667 388", color: "text-purple-400" },
              { icon: Linkedin, text: t.home.linkedin, color: "text-cyan-400", link: "https://www.linkedin.com/in/hectorperram/" }
            ].map((item, index) => (
              <div
                key={index}
                onClick={() => item.link && window.open(item.link, '_blank')}
                className="flex items-center gap-3 hover:scale-110 transition-transform duration-300 cursor-pointer group"
              >
                <item.icon size={20} className={`${item.color} group-hover:animate-spin`} />
                <span className="group-hover:text-white transition-colors">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Programming Languages Carousel */}
      <section className="bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 mb-8 border border-gray-700/50">
        <h2 className="text-3xl font-bold text-white mb-6 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            {t.home.technicalExpertise}
          </span>
        </h2>

        <div className="relative">
          <div className="flex items-center justify-center space-x-8">
            <button
              onClick={prevSkill}
              className="p-3 bg-gray-700/50 hover:bg-gray-600/50 rounded-full transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="text-cyan-400" size={24} />
            </button>

            <div className="flex items-center space-x-12">
              {[-1, 0, 1].map((offset) => {
                const index = (currentSkill + offset + programmingLanguages.length) % programmingLanguages.length;
                const skill = programmingLanguages[index];
                const isCenter = offset === 0;

                return (
                  <div
                    key={index}
                    className={`transition-all duration-500 ${isCenter
                      ? 'scale-125 opacity-100'
                      : 'scale-75 opacity-40'
                      }`}
                  >
                    <div className={`bg-gradient-to-br ${skill.color} p-6 rounded-2xl shadow-xl text-center min-w-[200px] transform hover:scale-110 transition-all duration-300`}>
                      <div className="text-4xl mb-2">{skill.icon}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{skill.name}</h3>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div
                          className="bg-gray-800 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold text-gray-800">{skill.level}%</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={nextSkill}
              className="p-3 bg-gray-700/50 hover:bg-gray-600/50 rounded-full transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="text-cyan-400" size={24} />
            </button>
          </div>

          <div className="flex justify-center mt-6 space-x-2">
            {programmingLanguages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSkill(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSkill
                  ? 'bg-cyan-400 scale-125'
                  : 'bg-gray-600 hover:bg-gray-500'
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Education Section */}
          <section className="bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-500 group">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Calendar className="text-white" size={24} />
              </div>
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">{t.home.education}</span>
            </h2>

            <div className="space-y-6">
              <div className="relative pl-6 border-l-4 border-cyan-500 hover:border-cyan-400 transition-colors duration-300">
                <div className="absolute w-4 h-4 bg-cyan-500 rounded-full -left-2.5 top-0 animate-pulse"></div>
                <h3 className="font-bold text-lg text-white">{t.home.currentEducation.university}</h3>
                <p className="text-cyan-400 font-semibold">{t.home.currentEducation.degree}</p>
                <p className="text-gray-300 font-medium">{t.home.currentEducation.period}</p>
                <p className="text-sm text-gray-400">{t.home.currentEducation.location}</p>
              </div>

              <div className="relative pl-6 border-l-4 border-gray-500 hover:border-gray-400 transition-colors duration-300">
                <div className="absolute w-4 h-4 bg-gray-500 rounded-full -left-2.5 top-0"></div>
                <h3 className="font-bold text-lg text-white">{t.home.previousEducation.university}</h3>
                <p className="text-gray-300 font-semibold">{t.home.previousEducation.degree}</p>
                <p className="text-gray-300 font-medium">{t.home.previousEducation.period}</p>
                <p className="text-sm text-gray-400">{t.home.previousEducation.location}</p>
              </div>
            </div>
          </section>

          {/* Additional Skills Section */}
          <section className="bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 group">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Shield className="text-white" size={24} />
              </div>
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">{t.home.additionalSkills}</span>
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                  <Shield size={18} className="text-red-400" />
                  {t.home.certifications}
                </h3>
                <ul className="text-sm text-gray-300 space-y-2">
                  {[
                    "Google Cybersecurity Professional Certificate",
                    "Lets Defend SOC Analyst Path",
                    "SOC 101 TCM Academy"
                  ].map((cert, index) => (
                    <li key={index} className="flex items-center gap-2 hover:text-red-400 transition-colors cursor-pointer">
                      <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                  <Globe size={18} className="text-green-400" />
                  {t.home.languages}
                </h3>
                <div className="flex gap-3">
                  <span className="bg-gradient-to-r from-green-400 to-emerald-500 text-gray-900 px-4 py-2 rounded-full text-sm font-semibold hover:scale-105 transition-transform cursor-default">
                    {t.home.professionalEnglish}
                  </span>
                  <span className="bg-gradient-to-r from-orange-400 to-red-500 text-gray-900 px-4 py-2 rounded-full text-sm font-semibold hover:scale-105 transition-transform cursor-default">
                    {t.home.nativeSpanish}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-white mb-3">{t.home.softSkills}</h3>
                <div className="flex flex-wrap gap-2">
                  {t.softSkillsList.map((skill, index) => (
                    <span key={skill} className="bg-gray-700/50 text-gray-300 px-3 py-1.5 rounded-full text-sm hover:bg-gray-600/50 hover:text-white transition-all duration-300 cursor-default hover:scale-105">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Achievements Section */}
          <section className="bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-500 group">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Award className="text-white" size={24} />
              </div>
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">{t.home.achievements}</span>
            </h2>

            <div className="border-l-4 border-yellow-500 pl-6 hover:border-yellow-400 transition-colors duration-300 relative">
              <div className="absolute w-4 h-4 bg-yellow-500 rounded-full -ml-8 mt-1 animate-pulse"></div>
              <h3 className="font-bold text-lg text-white">{t.home.internationalScholarship}</h3>
              <p className="text-sm text-gray-300 mt-2 leading-relaxed">
                {t.home.scholarshipDescription}
              </p>
            </div>
          </section>
        </div>

        {/* Right Column - Projects */}
        {/* Right Column - Projects */}
        <div className="lg:col-span-3">
          <section className="bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 group">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Code className="text-white" size={24} />
              </div>
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{t.home.projects}</span>
            </h2>

            <div className="grid gap-6">
              {t.home.projectsData.map((project, index) => {
                const projectColors = [
                  'from-green-400 to-emerald-400',
                  'from-blue-400 to-purple-400',
                  'from-purple-400 to-pink-400',
                  'from-red-400 to-orange-400',
                  'from-gray-400 to-slate-400'
                ];
                const projectTechs = [
                  ['Python'],
                  ['C++'],
                  ['HTML', 'CSS', 'JavaScript'],
                  ['Java'],
                  ['C']
                ];

                return (
                  <div
                    key={index}
                    onClick={() => project.githubUrl && window.open(project.githubUrl, '_blank')}
                    className={`group/project bg-gray-700/30 hover:bg-gray-700/50 rounded-2xl p-6 border border-gray-600/30 hover:border-gray-500/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${project.githubUrl ? 'cursor-pointer' : ''}`}
                    style={{
                      animationDelay: `${index * 200}ms`,
                      animation: isVisible ? 'slideInFromRight 0.8s ease-out forwards' : 'none'
                    }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-bold text-xl text-white group-hover/project:text-cyan-400 transition-colors duration-300">
                        {project.title}
                      </h3>
                      {index === 0 && (
                        <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-3 py-1 rounded-full text-xs font-bold animate-bounce">
                          ⭐ {t.home.featured}
                        </span>
                      )}
                    </div>

                    <p className="text-gray-300 leading-relaxed mb-4 group-hover/project:text-gray-200 transition-colors duration-300">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {projectTechs[index].map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className={`bg-gradient-to-r ${projectColors[index]} text-gray-900 px-4 py-2 rounded-full text-sm font-semibold hover:scale-105 transition-transform duration-300 cursor-default`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* GitHub Link Indicator */}
                    {project.githubUrl && (
                      <div className="flex items-center gap-2 text-gray-400 group-hover/project:text-cyan-400 transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                        <span className="text-sm">
                          {language === 'en' ? 'View on GitHub' : 'Ver en GitHub'}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );

  const renderConsulting = () => (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
          {t.consulting.title}
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          {t.consulting.subtitle}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-gray-700/50 hover:border-green-500/50 transition-all duration-500">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl">
              <BookOpen className="text-white" size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{t.consulting.classesTitle}</h2>
              <p className="text-green-400 font-semibold">{t.consulting.agesWelcome}</p>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            {t.consulting.features.map((feature, index) => {
              const icons = [Users, Clock, Laptop, DollarSign];
              const colors = ['text-green-400', 'text-blue-400', 'text-purple-400', 'text-yellow-400'];
              const Icon = icons[index];

              return (
                <div key={index} className="flex items-center gap-3">
                  <Icon className={colors[index]} size={20} />
                  <span className="text-gray-300">{feature}</span>
                </div>
              );
            })}
          </div>

          <div className="bg-gray-700/50 rounded-2xl p-6 mb-6">
            <h3 className="text-lg font-bold text-white mb-4">{t.consulting.whatYoullLearn}</h3>
            <ul className="space-y-2 text-gray-300">
              {t.consulting.learningPoints.map((point, index) => {
                const colors = ['bg-green-400', 'bg-blue-400', 'bg-purple-400', 'bg-yellow-400', 'bg-cyan-400'];
                return (
                  <li key={index} className="flex items-center gap-2">
                    <div className={`w-2 h-2 ${colors[index]} rounded-full`}></div>
                    {point}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="text-center">
            <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-gray-900 px-8 py-4 rounded-2xl font-bold text-lg mb-4">
              {t.consulting.pricePerClass}
            </div>
            <p className="text-sm text-gray-400">{t.consulting.availableSessions}</p>
          </div>
        </div>

        <div className="bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-500">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl">
              <Mail className="text-white" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-white">{t.consulting.getStarted}</h2>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-700/50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">{t.consulting.contactInfo}</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="text-blue-400" size={20} />
                  <div>
                    <p className="text-gray-300">{t.consulting.email}</p>
                    <p className="text-white font-semibold">hectorperalta722@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-green-400" size={20} />
                  <div>
                    <p className="text-gray-300">{t.consulting.phone}</p>
                    <p className="text-white font-semibold">🇨🇿 +420 721 667 388<br />🇲🇽 +52 442 474 5384</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl p-6 border border-blue-500/30">
              <h3 className="text-lg font-bold text-white mb-2">{t.consulting.whyChoose}</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                {t.consulting.whyChoosePoints.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="text-center">
              <p className="text-gray-400 text-sm mb-4">
                {t.consulting.readyToStart}
              </p>
              <button className="bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white px-8 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105">
                {t.consulting.contactToday}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderFreelance = () => (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          {t.freelance.title}
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          {t.freelance.subtitle}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {t.freelance.services.map((service, index) => {
          const serviceIcons = ["🌐", "💻", "🗄️", "🤖"];
          const serviceColors = [
            'from-blue-400 to-cyan-400',
            'from-purple-400 to-pink-400',
            'from-green-400 to-emerald-400',
            'from-yellow-400 to-orange-400'
          ];

          return (
            <div
              key={index}
              className="bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:scale-[1.02] group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-4 bg-gradient-to-br ${serviceColors[index]} rounded-2xl text-4xl group-hover:scale-110 transition-transform duration-300`}>
                  {serviceIcons[index]}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-purple-400 font-semibold">{service.price}</p>
                </div>
              </div>

              <p className="text-gray-300 leading-relaxed mb-6">
                {service.description}
              </p>


            </div>
          );
        })}
      </div>

      <div className="bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-gray-700/50">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">{t.freelance.readyToStart}</h2>
          <p className="text-gray-300 text-lg">
            {t.freelance.readySubtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white mb-4">{t.freelance.whyWorkWithMe}</h3>
            <ul className="space-y-3">
              {t.freelance.whyWorkPoints.map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-300">
                  <span className="text-2xl">{item.icon}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-700/50 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-6">{t.freelance.contactForWork}</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="text-blue-400" size={24} />
                <div>
                  <p className="text-gray-300">{t.consulting.email}</p>
                  <p className="text-white font-semibold">hectorperalta722@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-green-400" size={24} />
                <div>
                  <p className="text-gray-300">{t.consulting.phone}</p>
                  <p className="text-white font-semibold">🇨🇿 +420 721 667 388<br />🇲🇽 +52 442 474 5384</p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl border border-purple-500/30">
              <p className="text-sm text-gray-300 text-center">
                <strong className="text-white">{t.freelance.freeConsultation}</strong>
                <br />
                {t.freelance.discussRequirements}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-10 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
        </div>
      </div>

      {renderNavbar()}

      <div className="relative z-10 container mx-auto px-4 pt-24 pb-8 max-w-7xl">
        {activeSection === 'home' && renderHome()}
        {activeSection === 'consulting' && renderConsulting()}
        {activeSection === 'freelance' && renderFreelance()}
      </div>

      <style jsx>{`
        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

export default App;

