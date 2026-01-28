import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronRight, BookOpen, Heart, Zap, DollarSign, Instagram, MapPin } from 'lucide-react';
import { INITIAL_PROJECTS, TESTIMONIALS, EXTERNAL_URL, INSTAGRAM_URL } from './constants';

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImage, setHeroImage] = useState("https://images.unsplash.com/photo-1579369062334-a0346c7ba286?q=80&w=2070&auto=format&fit=crop");

  // Refs for scrolling
  const heroRef = useRef<HTMLElement>(null);
  const missionRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const testimonialsRef = useRef<HTMLElement>(null);

  // Set random hero image on mount
  useEffect(() => {
    const images = INITIAL_PROJECTS.map(p => p.image);
    images.push("https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop"); 
    const randomImg = images[Math.floor(Math.random() * images.length)];
    setHeroImage(randomImg);
  }, []);

  const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
    setMobileMenuOpen(false);
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-100 bg-brand-dark selection:bg-brand-orange selection:text-white">
      
      {/* --- HEADER --- */}
      <header className="sticky top-0 z-40 bg-brand-dark/95 border-b border-gray-800 backdrop-blur-md">
        <div className="container mx-auto max-w-7xl flex justify-between items-center py-4 px-6">
          <button 
            onClick={() => scrollToSection(heroRef)} 
            className="text-3xl md:text-4xl font-display uppercase tracking-wider leading-none"
          >
            Hagalo <span className="text-brand-orange">Real</span>
          </button>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection(missionRef)} className="text-sm font-bold uppercase tracking-widest hover:text-brand-orange transition-colors">El Código</button>
            <button onClick={() => scrollToSection(projectsRef)} className="text-sm font-bold uppercase tracking-widest hover:text-brand-orange transition-colors">El Parche</button>
            <button onClick={() => scrollToSection(testimonialsRef)} className="text-sm font-bold uppercase tracking-widest hover:text-brand-orange transition-colors">La Voz</button>
            <a 
              href={EXTERNAL_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-brand-orange hover:bg-white hover:text-brand-orange text-white px-6 py-2 font-display uppercase tracking-wide transition-all transform hover:-translate-y-1 skew-x-[-10deg]"
            >
              <span className="skew-x-[10deg] inline-block">Aportar</span>
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white hover:text-brand-orange transition-colors" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={32} strokeWidth={3} /> : <Menu size={32} strokeWidth={3} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-brand-asphalt border-t border-gray-800 animate-in slide-in-from-top-2">
            <div className="flex flex-col p-6 space-y-6">
                <button onClick={() => scrollToSection(missionRef)} className="text-left text-2xl font-display uppercase text-white">El Código</button>
                <button onClick={() => scrollToSection(projectsRef)} className="text-left text-2xl font-display uppercase text-white">El Parche</button>
                <button onClick={() => scrollToSection(testimonialsRef)} className="text-left text-2xl font-display uppercase text-white">La Voz</button>
                <a href={EXTERNAL_URL} target="_blank" rel="noopener noreferrer" className="text-center bg-brand-orange text-white py-4 font-display text-xl uppercase tracking-wider">Donar Ahora</a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow">
        
        {/* --- HERO SECTION --- */}
        <section 
            ref={heroRef}
            className="relative min-h-[600px] h-[90vh] flex items-center justify-center overflow-hidden"
        >
            {/* Background Image with Gritty Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src={heroImage} 
                    alt="Medellin Street Life" 
                    className="w-full h-full object-cover grayscale brightness-[0.6] contrast-[1.2]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent"></div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/concrete-wall.png')] opacity-20"></div>
            </div>

            <div className="relative z-10 container mx-auto px-6 text-center text-white max-w-5xl mt-10">
                <div className="inline-flex items-center gap-2 border border-brand-orange bg-black/50 px-4 py-2 mb-8 backdrop-blur-sm transform -rotate-1">
                    <MapPin size={16} className="text-brand-orange" />
                    <span className="text-brand-orange font-bold text-sm uppercase tracking-widest font-sans">Medellín, Colombia</span>
                </div>
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-display uppercase mb-6 leading-[0.9] drop-shadow-xl">
                    La Calle <span className="text-brand-orange">Crea</span>,<br/>
                    El Barrio <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">Crece</span>.
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 mb-12 font-medium max-w-2xl mx-auto leading-relaxed border-l-4 border-brand-orange pl-6 text-left md:text-center md:border-l-0 md:pl-0">
                    Transformamos las comunas con acciones reales. Del asfalto nacen los sueños más grandes.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <button 
                        onClick={() => scrollToSection(projectsRef)}
                        className="bg-brand-orange hover:bg-white hover:text-black text-white text-lg font-display uppercase tracking-widest py-4 px-12 transition-all transform hover:-translate-y-1 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]"
                    >
                        Ver La Movida
                    </button>
                    <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-2 border-white hover:border-brand-orange hover:text-brand-orange text-white text-lg font-display uppercase tracking-widest py-4 px-12 transition-all flex items-center justify-center gap-3 backdrop-blur-sm"
                    >
                        <Instagram size={24} /> Síguenos
                    </a>
                </div>
            </div>
        </section>

        {/* --- MISSION SECTION (El Código) --- */}
        <section ref={missionRef} className="py-24 bg-brand-dark relative border-b border-gray-800">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-asphalt skew-x-12 opacity-50 pointer-events-none"></div>
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="mb-20">
                    <h2 className="text-5xl md:text-7xl font-display uppercase text-white mb-2 leading-none">El Código <br /><span className="text-brand-orange">De La Calle</span></h2>
                    <p className="text-gray-400 text-lg max-w-md mt-4 font-mono">/// Tres pilares fundamentales para cambiar la vuelta.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { icon: BookOpen, title: "MENTE", subtitle: "Educación", text: "El conocimiento es poder. Afilamos mentes para que nadie les eche cuentos." },
                        { icon: Heart, title: "CORA", subtitle: "Bienestar", text: "Salud y comida en la mesa. Sin barriga llena no hay corazón contento." },
                        { icon: Zap, title: "PODER", subtitle: "Esperanza", text: "Arte, deporte y cultura. Demostrando que el talento sobra en el barrio." }
                    ].map((item, idx) => (
                        <div key={idx} className="bg-brand-asphalt p-8 border border-gray-800 hover:border-brand-orange transition-all duration-300 group relative overflow-hidden">
                            <div className="absolute -right-10 -top-10 bg-brand-orange/10 w-40 h-40 rounded-full blur-3xl group-hover:bg-brand-orange/20 transition-all"></div>
                            <item.icon className="w-12 h-12 text-brand-orange mb-6" strokeWidth={1.5} />
                            <h3 className="text-4xl font-display text-white mb-1 uppercase">{item.title}</h3>
                            <h4 className="text-brand-orange font-bold uppercase tracking-widest text-xs mb-4">{item.subtitle}</h4>
                            <p className="text-gray-400 leading-relaxed text-lg">{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* --- PROJECTS SECTION (El Parche) --- */}
        <section ref={projectsRef} className="py-24 bg-black relative">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <span className="text-brand-orange font-mono text-sm mb-2 block">/// PROYECTOS ACTIVOS</span>
                        <h2 className="text-5xl md:text-7xl font-display uppercase text-white leading-none">
                            Parches <span className="text-stroke-white text-transparent">Reales</span>
                        </h2>
                    </div>
                    <p className="text-gray-400 max-w-sm text-right md:text-right text-sm">
                        Proyectos firmes y verificados. Cada peso cuenta, cada acción suma.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {INITIAL_PROJECTS.map((project) => {
                        const percent = Math.min(100, (project.raised / project.goal) * 100);
                        return (
                            <div key={project.id} className="bg-brand-asphalt border border-gray-800 flex flex-col hover:border-brand-orange transition-all duration-300 group">
                                {/* Image Header */}
                                <div className="h-64 overflow-hidden relative">
                                    <div className="absolute top-4 left-4 bg-brand-orange text-black font-display text-lg px-3 py-1 uppercase z-10">
                                        {project.category}
                                    </div>
                                    <img 
                                        src={project.image} 
                                        alt={project.title} 
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-brand-asphalt via-transparent to-transparent"></div>
                                </div>

                                <div className="p-6 flex-grow flex flex-col">
                                    <div className="flex justify-between items-center mb-2">
                                        <h3 className="text-2xl font-display text-white uppercase leading-none">{project.title}</h3>
                                        <span className="text-2xl">{project.icon}</span>
                                    </div>
                                    <p className="text-gray-400 text-sm mb-6 flex-grow border-l-2 border-gray-700 pl-3 leading-relaxed">{project.description}</p>
                                    
                                    {/* Progress Bar */}
                                    <div className="mt-auto bg-black p-4 border border-gray-800">
                                        <div className="flex justify-between text-xs font-mono mb-2 uppercase text-gray-400">
                                            <span>Recaudado</span>
                                            <span>Meta</span>
                                        </div>
                                        <div className="flex justify-between text-sm font-bold mb-3 text-white">
                                            <span className="text-brand-orange">{formatCurrency(project.raised)}</span>
                                            <span>{formatCurrency(project.goal)}</span>
                                        </div>
                                        <div className="w-full bg-gray-800 h-1">
                                            <div 
                                                className="bg-brand-orange h-full transition-all duration-1000 ease-out" 
                                                style={{ width: `${percent}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 border-t border-gray-800">
                                    <a 
                                        href={EXTERNAL_URL}
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 bg-white text-black hover:bg-brand-orange hover:text-white text-sm font-bold py-4 uppercase tracking-wider transition-colors"
                                    >
                                        <DollarSign size={18} /> Aportar
                                    </a>
                                    <a 
                                        href={INSTAGRAM_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 bg-black text-white hover:bg-gray-900 text-sm font-bold py-4 uppercase tracking-wider transition-colors"
                                    >
                                        <Instagram size={18} /> Ver Más
                                    </a>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>

        {/* --- TESTIMONIALS SECTION (La Voz) --- */}
        <section ref={testimonialsRef} className="py-24 bg-brand-dark border-t border-gray-800">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="text-center mb-20">
                    <h2 className="text-5xl md:text-6xl font-display uppercase text-white mb-4">La Voz <span className="text-gray-600">Del Bloque</span></h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((t) => (
                        <div key={t.id} className="bg-transparent border border-gray-700 p-8 hover:bg-gray-900 transition-colors relative">
                             <span className="text-6xl font-display text-brand-orange opacity-20 absolute top-4 left-4">"</span>
                             <p className="text-gray-300 italic relative z-10 mb-8 text-lg font-light leading-relaxed pt-6">
                                {t.quote}
                             </p>
                             <div className="flex items-center gap-4 border-t border-gray-800 pt-6">
                                <div className="w-12 h-12 bg-brand-orange text-black font-display text-xl flex items-center justify-center">
                                    {t.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-bold text-white uppercase tracking-wide">{t.name}</p>
                                    <p className="text-xs text-gray-500 font-mono uppercase">{t.age} - {t.city}</p>
                                </div>
                             </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-black text-white py-16 border-t-4 border-brand-orange">
        <div className="container mx-auto px-6 max-w-6xl">
            <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
                <div>
                    <h3 className="text-4xl font-display uppercase text-white mb-2">Hagalo <span className="text-brand-orange">Real</span></h3>
                    <p className="text-gray-500 text-sm max-w-xs font-mono">Medellín no se detiene. Nosotros tampoco. <br/>Plataforma de impacto social directo.</p>
                </div>
                
                <div className="flex flex-col gap-4">
                     <p className="font-display uppercase text-lg">Conéctate</p>
                     <a 
                        href={INSTAGRAM_URL} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-gray-400 hover:text-brand-orange transition-colors"
                    >
                        <Instagram size={24} /> <span className="uppercase tracking-widest text-sm font-bold">@ninos.del.futuro</span>
                    </a>
                </div>
            </div>
            
            <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 font-mono uppercase">
                <p>&copy; 2025 Hagalo Real. Demo.</p>
                <p className="mt-2 md:mt-0">Gestión por <a href={EXTERNAL_URL} className="text-brand-orange hover:underline">Niños del Futuro</a></p>
            </div>
        </div>
      </footer>

    </div>
  );
};

export default App;