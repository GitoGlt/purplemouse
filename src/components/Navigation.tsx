import { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import logo from '@/assets/logo.png';

interface NavigationProps {
  currentLang: string;
  onLangChange: (lang: string) => void;
}

const Navigation = ({ currentLang, onLangChange }: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
  ];

  const navItems = [
    { key: 'home', en: 'Home', fr: 'Accueil', es: 'Inicio' },
    { key: 'about', en: 'About', fr: 'À propos', es: 'Acerca de' },
    { key: 'game', en: 'Purple Game', fr: 'Jeu Purple', es: 'Juego Purple' },
    { key: 'menu', en: 'Menu', fr: 'Menu', es: 'Menú' },
    { key: 'contact', en: 'Contact', fr: 'Contact', es: 'Contacto' },
  ];

  const handleNavClick = (key: string) => {
    const element = document.getElementById(key);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const getText = (item: any) => item[currentLang as keyof typeof item];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src={logo} 
              alt="CSC Purple Mouse" 
              className="h-12 w-12 object-cover rounded-full shadow-glow animate-float"
            />
            <div className="hidden md:block">
              <h1 className="text-xl font-bold text-gradient-hero font-playfair">
                CSC Purple Mouse
              </h1>
              <p className="text-xs text-white/70">Cannabis Social Club</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNavClick(item.key)}
                className="text-white/90 hover:text-white font-medium transition-colors duration-300 hover:text-gradient-purple"
              >
                {getText(item)}
              </button>
            ))}
          </div>

          {/* Language & Mobile Menu */}
          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors duration-300"
              >
                <Globe className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">
                  {languages.find(lang => lang.code === currentLang)?.flag}
                </span>
              </button>

              {isLangMenuOpen && (
                <div className="absolute top-full right-0 mt-2 bg-black/80 backdrop-blur-md rounded-lg border border-white/10 overflow-hidden animate-slide-up">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        onLangChange(lang.code);
                        setIsLangMenuOpen(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-white/10 transition-colors duration-300 ${
                        currentLang === lang.code ? 'bg-primary/20 text-primary-glow' : 'text-white'
                      }`}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <span className="font-medium">{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors duration-300"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/80 backdrop-blur-md rounded-lg mt-4 mb-4 border border-white/10 animate-slide-up">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNavClick(item.key)}
                className="block w-full text-left px-6 py-4 text-white/90 hover:text-white hover:bg-white/10 font-medium transition-all duration-300 border-b border-white/5 last:border-b-0"
              >
                {getText(item)}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;