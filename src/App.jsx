import React, { useState } from 'react';
import { Camera, Home, Layers, Mail, Maximize2, Palette, Smartphone, User, Instagram, Phone, ChevronLeft, ChevronRight, X } from 'lucide-react';

const App = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const contactInfo = {
    phone: "(98) 98403-9079",
    email: "paulovictorcr@hotmail.com",
    instagram: "@paulowribeiro.arq",
    instagramLink: "https://instagram.com/paulowribeiro.arq"
  };

  const handleImageError = (e, fallbackType) => {
    const fallbacks = {
      kitchen: "https://images.unsplash.com/photo-1556911220-e15224bbafb0?auto=format&fit=crop&w=1200&q=80",
      living: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      detail: "https://images.unsplash.com/photo-1556912177-f547c12dd0ee?auto=format&fit=crop&w=1200&q=80",
      hero: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
      logo: "https://via.placeholder.com/150x50/000000/FFFFFF?text=PAULO+VICTOR",
      profile: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=90"
    };
    // Evita loop infinito se o fallback também falhar
    if (e.target.src !== fallbacks[fallbackType]) {
        e.target.src = fallbacks[fallbackType] || fallbacks.hero;
    }
  };

  // ESTRUTURA NOVA: Projetos contêm uma galeria de imagens
  const projects = [
    {
      id: 1,
      title: "Residência Conceito Aberto",
      category: "Interiores Residencial",
      coverImage: "Enscape_2025-12-13-12-02-01.png", 
      fallback: "hero",
      description: "Projeto completo de interiores focado na integração entre cozinha, jantar e living. A proposta utiliza materiais naturais como madeira freijó e pedra bruta para criar um ambiente sofisticado e acolhedor.",
      location: "Barreirinhas - MA",
      year: "2025",
      tools: ["Interiores", "Pedras naturais", "Arquitetura"],
      gallery: [
        { src: "Enscape_2025-12-13-12-02-01.png", caption: "Integração total da área social", fallback: "kitchen" },
        { src: "Enscape_2025-12-13-12-04-55.png", caption: "Sala de Jantar com iluminação pontual", fallback: "hero" },
        { src: "Enscape_2025-12-11-19-24-28.png", caption: "Living com parede em pedra natural", fallback: "living" },
        { src: "Enscape_2025-12-11-19-27-56.png", caption: "Perspectiva do Home Theater e marcenaria", fallback: "living" },
        { src: "Enscape_2025-12-11-19-33-53.png", caption: "Detalhamento de marcenaria da cozinha", fallback: "detail" },
        { src: "Enscape_2025-12-13-12-02-42.png", caption: "Estudo de iluminação natural", fallback: "detail" }
      ]
    },
    // MODELO PARA O PRÓXIMO PROJETO
    {
      id: 2,
      title: "Reforma Apartamento",
      category: "Interiores Residencial",
      coverImage: "JOANA AMB01 - COZ V2.png", 
      fallback: "living",
      description: "Equilíbrio e fluidez definem este projeto de interiores. A integração entre sala e cozinha aposta no contraste entre a marcenaria amadeirada e o azul petróleo, utilizando painéis ripados para setorizar sem fechar os espaços. Essa mesma atmosfera de conforto e funcionalidade estende-se ao quarto do bebê, onde tons suaves e detalhes lúdicos criam um refúgio acolhedor e moderno para toda a família.",
      location: "São Luís - MA",
      year: "2025",
      tools: ["Interiores", "Projeto integrado", "Arquitetura"],
      gallery: [
        { src: "JOANA QUARTO BEBÊ_V02.png", caption: "Quarto de Bebê", fallback: "living" },
        { src: "JOANA QUARTO BEBÊ_V03.png", caption: "Quarto de Bebê", fallback: "kitchen" },
        { src: "JOANA AMB01 - SALA V2.png", caption: "Sala de Estar" },
        { src: "JOANA AMB01 - COZ V2.png", caption: "Cozinha Compacta" },
        { src: "JOANA AMB01 - COZ V3.png", caption: "Cozinha Compacta" },
        { src: "JOANA AMB01 - COZ V4.png", caption: "Cozinha Compacta" }
      ]
    },
    {
      id: 3,
      title: "Projeto Fachada Contemporânea",
      category: "Reforma Fachada",
      coverImage: "PROJETO FACHADA RAFA.png", 
      fallback: "living",
      description: "Linhas retas e volumes puros definindo a personalidade desta casa. Apostamos no pórtico em cimento queimado para marcar a entrada, criando um contraste incrível com o fundo em pedra rústica na garagem. A iluminação pontual entrou para fechar a composição e valorizar cada detalhe dos materiais.",
      location: "São Luís - MA",
      year: "2025",
      tools: ["Fachadas Modernas", "Arquitetura Contemporânea"],
      gallery: [
        { src: "PROJETO FACHADA RAFA.png", caption: "Fachada", fallback: "living" },
        { src: "PROJETO FACHADA RAFA II.jpg", caption: "Cozinha Compacta", fallback: "kitchen" }
      ]
    },
    {
      id: 4,
      title: "Projeto Fachada Minimalista",
      category: "Reforma Fachada",
      coverImage: "PROJETO FACHADA TADEU I.png", 
      fallback: "living",
      description: "Nesta fachada, a volumetria ganha destaque através do jogo de materiais e cores. Criámos um ponto focal central com o volume em pedra fileteada, realçado pela iluminação de arandelas, que contrasta perfeitamente com o pórtico em mármore azul profundo. O uso de tons neutros na base e os elementos metálicos brancos trazem leveza e modernidade, resultando numa estética urbana e cheia de personalidade.",
      location: "São Luís - MA",
      year: "2023",
      tools: ["Fachadas residenciais", "Arquitetura de Exteriores"],
      gallery: [
        { src: "PROJETO FACHADA TADEU I.png", caption: "Sala de Estar", fallback: "living" },
        { src: "PROJETO FACHADA TADEU II.png", caption: "Cozinha Compacta", fallback: "kitchen" }
      ]
    }
  ];

  const skills = [
    { name: "Modelagem BIM", level: "95%" },
    { name: "Modelagem 3D", level: "98%" },
    { name: "Renderização", level: "94%" },
    { name: "Design de Interiores", level: "90%" },
    { name: "Detalhamento Executivo", level: "88%" }
  ];

  // Funções de navegação da galeria
  const openProject = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (!selectedProject) return;
    setCurrentImageIndex((prev) => (prev === selectedProject.gallery.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    if (!selectedProject) return;
    setCurrentImageIndex((prev) => (prev === 0 ? selectedProject.gallery.length - 1 : prev - 1));
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 font-sans selection:bg-stone-200">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6 h-28 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src="LOGO 02.png" 
              alt="Logo" 
              className="h-24 w-auto object-contain"
              style={{ mixBlendMode: 'multiply' }}
              onError={(e) => handleImageError(e, 'logo')}
            />
          </div>
          <div className="hidden md:flex space-x-10 text-xs font-bold uppercase tracking-widest text-stone-500">
            <a href="#home" className="hover:text-stone-900 transition-colors">Início</a>
            <a href="#projects" className="hover:text-stone-900 transition-colors">Projetos</a>
            <a href="#about" className="hover:text-stone-900 transition-colors">Sobre</a>
            <a href="#contact" className="hover:text-stone-900 transition-colors">Contato</a>
          </div>
          <a 
            href={`https://wa.me/5598984039079`} 
            target="_blank" 
            className="hidden md:block px-6 py-2.5 bg-stone-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-stone-700 transition-all"
          >
            Orçamento
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-40 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-in slide-in-from-left duration-700">
              <span className="text-stone-400 text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Arquitetura & Design 3D</span>
              <h1 className="text-5xl md:text-7xl font-light leading-tight tracking-tight text-stone-900">
                A materialização do seu <span className="font-serif italic text-stone-500">sonho</span> em alta fidelidade.
              </h1>
              <p className="mt-8 text-lg text-stone-500 max-w-lg leading-relaxed font-light">
                Buscamos transformar conceitos arquitetônicos em experiências visuais imersivas, unindo precisão técnica e sensibilidade estética.
              </p>
              <div className="mt-12 flex flex-wrap gap-4">
                <a href="#projects" className="px-10 py-5 bg-stone-900 text-white font-bold text-xs uppercase tracking-widest rounded-sm hover:shadow-2xl transition-all">Explorar Portfólio</a>
                <div className="flex items-center space-x-6 px-4">
                   <a href={contactInfo.instagramLink} target="_blank" className="text-stone-400 hover:text-stone-900 transition-colors"><Instagram size={20} /></a>
                   <a href={`mailto:${contactInfo.email}`} className="text-stone-400 hover:text-stone-900 transition-colors"><Mail size={20} /></a>
                </div>
              </div>
            </div>
            <div className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-sm shadow-2xl bg-stone-100">
              <img 
                src="Enscape_2025-12-13-12-02-01.png" 
                alt="Highlight Project" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000"
                onError={(e) => handleImageError(e, 'hero')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section id="projects" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-3xl font-light tracking-tight text-stone-900">Projetos Selecionados</h2>
            <div className="h-0.5 w-20 bg-stone-900 mt-4"></div>
            <p className="mt-4 text-stone-500 font-light max-w-2xl">
              Navegue pelos projetos abaixo. Clique para visualizar a galeria completa e os detalhes de cada obra.
            </p>
          </div>

          {/* Grid de Projetos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="group cursor-pointer flex flex-col"
                onClick={() => openProject(project)}
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-stone-100 mb-6 rounded-sm shadow-md">
                  <img 
                    src={project.coverImage} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => handleImageError(e, project.fallback)}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                     <span className="px-6 py-3 bg-white/90 backdrop-blur text-stone-900 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                       Ver Galeria
                     </span>
                  </div>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">{project.category}</span>
                  <h3 className="text-2xl font-light text-stone-900 mb-3 group-hover:text-stone-600 transition-colors">{project.title}</h3>
                  <p className="text-sm text-stone-500 font-light line-clamp-2">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-stone-900 text-stone-100 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-4xl font-light mb-12 text-stone-100">Expertise Técnica</h2>
            <div className="space-y-8">
              {skills.map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-3">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400">{skill.name}</span>
                    <span className="text-[10px] font-mono text-stone-500">{skill.level}</span>
                  </div>
                  <div className="h-[1px] w-full bg-stone-800">
                    <div 
                      className="h-full bg-stone-400" 
                      style={{ width: skill.level }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-16 pt-16 border-t border-stone-800 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-stone-800 rounded-sm text-stone-400"><Phone size={20} /></div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-stone-500 mb-1 text-stone-500">Telefone</p>
                  <p className="text-sm font-light text-stone-100">{contactInfo.phone}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-stone-800 rounded-sm text-stone-400"><Mail size={20} /></div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-stone-500 mb-1 text-stone-500">E-mail</p>
                  <p className="text-sm font-light truncate text-stone-100">{contactInfo.email}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-stone-800 aspect-[4/5] p-12 flex flex-col justify-end rounded-sm">
             <img 
               src="foto_perfil.jpg?v=3" 
               alt="Paulo Victor Ribeiro" 
               className="w-64 h-64 object-cover object-top rounded-full mb-8 border-4 border-stone-700 shadow-2xl bg-stone-900"
               onError={(e) => handleImageError(e, 'profile')}
               style={{ 
                 // Corrige o serrilhado em imagens de alta resolução reduzidas
                 imageRendering: 'auto', 
                 transform: 'translateZ(0)',
                 backfaceVisibility: 'hidden'
               }}
             />
             <h3 className="text-3xl font-light mb-6 text-stone-100">Paulo Victor Ribeiro</h3>
             <p className="text-stone-400 font-light leading-relaxed">
               Arquiteto focado na materialização de projetos com alto nível de detalhamento. Especialista em fluxos de trabalho BIM e visualização em tempo real.
             </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-20 bg-white border-t border-stone-100 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0 text-stone-900">
          <img 
            src="LOGO 02.png" 
            alt="Logo Footer" 
            className="h-40 w-auto opacity-70 grayscale hover:grayscale-0 transition-all"
            style={{ mixBlendMode: 'multiply' }}
            onError={(e) => handleImageError(e, 'logo')}
          />
          <div className="flex space-x-8">
             <a href={contactInfo.instagramLink} target="_blank" className="text-stone-400 hover:text-stone-900 transition-colors"><Instagram size={18} /></a>
             <a href={`mailto:${contactInfo.email}`} className="text-stone-400 hover:text-stone-900 transition-colors"><Mail size={18} /></a>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">© 2026 PAULO VICTOR ARQUITETURA</p>
        </div>
      </footer>

      {/* Modal / Gallery Lightbox */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300">
          
          {/* Botão Fechar */}
          <button 
            className="absolute top-6 right-6 p-2 bg-stone-100 rounded-full hover:bg-stone-200 transition-colors z-50"
            onClick={() => setSelectedProject(null)}
          >
            <X size={24} className="text-stone-900" />
          </button>

          <div className="max-w-7xl w-full h-full flex flex-col md:flex-row bg-white shadow-2xl rounded-sm overflow-hidden border border-stone-100 relative">
            
            {/* Área da Imagem (Esquerda/Topo) */}
            {/* CORREÇÃO MOBILE: min-h-[50vh] força a imagem a ocupar metade da tela no celular */}
            <div className="relative flex-grow min-h-[50vh] md:min-h-0 bg-stone-900 flex items-center justify-center overflow-hidden group">
              <img 
                src={selectedProject.gallery[currentImageIndex].src} 
                alt={selectedProject.gallery[currentImageIndex].caption} 
                className="max-w-full max-h-full object-contain"
                onError={(e) => handleImageError(e, selectedProject.gallery[currentImageIndex].fallback)}
              />
              
              {/* Botões de Navegação */}
              <button 
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 text-white hover:bg-black/80 rounded-full transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 text-white hover:bg-black/80 rounded-full transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronRight size={24} />
              </button>

              {/* Legenda Flutuante da Imagem */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                <p className="text-sm font-light text-center">{selectedProject.gallery[currentImageIndex].caption}</p>
              </div>
            </div>

            {/* Barra Lateral de Detalhes (Direita/Baixo) */}
            <div className="md:w-96 bg-white flex flex-col border-l border-stone-100">
              <div className="p-8 overflow-y-auto flex-grow">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 mb-2 block">{selectedProject.category}</span>
                <h2 className="text-2xl font-light text-stone-900 mb-6">{selectedProject.title}</h2>
                
                <div className="space-y-6 text-sm font-light text-stone-600">
                  <p>{selectedProject.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-stone-100">
                    <div>
                      <span className="block text-[10px] font-bold uppercase text-stone-400 tracking-widest">Local</span>
                      <span>{selectedProject.location}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase text-stone-400 tracking-widest">Ano</span>
                      <span>{selectedProject.year}</span>
                    </div>
                  </div>

                  <div>
                    {/* ALTERAÇÃO AQUI: Substituído "Softwares" por "Hashtags" */}
                    <span className="block text-[10px] font-bold uppercase text-stone-400 tracking-widest mb-2">Hashtags</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tools.map((tool) => (
                        <span key={tool} className="px-3 py-1 bg-stone-100 text-stone-600 text-[10px] font-bold rounded-sm">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Miniaturas */}
              <div className="p-4 bg-stone-50 border-t border-stone-100">
                <p className="text-[10px] font-bold uppercase text-stone-400 tracking-widest mb-3">Galeria do Projeto</p>
                <div className="grid grid-cols-4 gap-2">
                  {selectedProject.gallery.map((img, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`aspect-square relative rounded-sm overflow-hidden border-2 transition-all ${currentImageIndex === idx ? 'border-stone-900 opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    >
                      <img 
                        src={img.src} 
                        className="w-full h-full object-cover" 
                        onError={(e) => handleImageError(e, img.fallback)}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default App;