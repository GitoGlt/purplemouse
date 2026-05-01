import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, UserPlus } from 'lucide-react';
import video2 from '@/assets/video2.mp4';
import MembershipForm from './MembershipForm';

interface VideoHeroProps {
  currentLang: string;
}

const VideoHero = ({ currentLang }: VideoHeroProps) => {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isMembershipFormOpen, setIsMembershipFormOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const videos = [
    {
      src: video2,
      poster: '/api/placeholder/1920/1080'
    }
  ];

  const heroTexts = {
    en: {
      title: "Welcome to CSC Purple Mouse",
      subtitle: "Premium Cannabis Social Club",
      description: "Experience the finest selection in a sophisticated environment",
      cta: "Discover Our Menu",
      membership: "Become a Member"
    },
    fr: {
      title: "Bienvenue au CSC Purple Mouse",
      subtitle: "Club Social Cannabis Premium",
      description: "Découvrez la plus belle sélection dans un environnement sophistiqué",
      cta: "Découvrir Notre Menu",
      membership: "Devenir Membre"
    },
    es: {
      title: "Bienvenido a CSC Purple Mouse",
      subtitle: "Club Social de Cannabis Premium",
      description: "Experimenta la mejor selección en un ambiente sofisticado",
      cta: "Descubre Nuestro Menú",
      membership: "Hacerse Miembro"
    }
  };

  const texts = heroTexts[currentLang as keyof typeof heroTexts];

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.src = videos[currentVideo].src;
      video.load();
      if (isPlaying) {
        video.play().catch(console.error);
      }
    }
  }, [currentVideo, videos]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          muted={isMuted}
          loop
          playsInline
          poster={videos[currentVideo].poster}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
      </div>

      {/* Video Controls */}
      <div className="absolute bottom-6 right-6 flex space-x-3 z-20">
        <button
          onClick={togglePlay}
          className="p-3 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 hover:bg-black/70 transition-all duration-300 hover:scale-110"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-white" />
          ) : (
            <Play className="w-5 h-5 text-white" />
          )}
        </button>
        <button
          onClick={toggleMute}
          className="p-3 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 hover:bg-black/70 transition-all duration-300 hover:scale-110"
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-white" />
          ) : (
            <Volume2 className="w-5 h-5 text-white" />
          )}
        </button>
      </div>

      {/* Video Indicators - Hide when only one video */}
      {videos.length > 1 && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {videos.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentVideo(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentVideo === index
                  ? 'bg-primary-glow shadow-glow'
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      )}

      {/* Hero Content */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="text-center px-4 max-w-4xl animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-playfair">
            <span className="text-gradient-green">{texts.title}</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-4 font-medium">
            {texts.subtitle}
          </p>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            {texts.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              className="btn-hero animate-glow"
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {texts.cta}
            </button>
            <button 
              className="btn-hero-secondary animate-glow flex items-center gap-2"
              onClick={() => setIsMembershipFormOpen(true)}
            >
              <UserPlus className="w-5 h-5" />
              {texts.membership}
            </button>
          </div>
        </div>
      </div>

      {/* Membership Form Modal */}
      <MembershipForm
        isOpen={isMembershipFormOpen}
        onClose={() => setIsMembershipFormOpen(false)}
        currentLang={currentLang}
      />

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default VideoHero;