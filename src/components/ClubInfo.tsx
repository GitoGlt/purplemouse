import { Clock, Phone, MapPin, Calendar } from 'lucide-react';
import purpleVideo from '@/assets/purple-video.mp4';

interface ClubInfoProps {
  currentLang: string;
}

const ClubInfo = ({ currentLang }: ClubInfoProps) => {
  const infoTexts = {
    en: {
      title: "Visit Our Club",
      subtitle: "Experience Premium Cannabis Culture",
      description: "Located in the heart of Campoamor, CSC Purple Mouse offers an exclusive environment for cannabis enthusiasts. Our club provides a sophisticated space where members can enjoy premium quality products in a safe and welcoming atmosphere.",
      hours: "Opening Hours",
      hoursTime: "Every Day 10:00 AM - 12:00 PM",
      contact: "Contact Information",
      address: "Address",
      addressText: "Calle Isla Menorca 5, Campoamor",
      phone: "Phone",
      phoneText: "+34 611 303 260",
      membership: "Membership",
      membershipText: "Private members only",
      features: [
        "Premium Cannabis Selection",
        "Comfortable Lounge Areas",
        "Expert Staff Guidance",
        "Safe & Discreet Environment"
      ]
    },
    fr: {
      title: "Visitez Notre Club",
      subtitle: "Découvrez la Culture Cannabis Premium",
      description: "Situé au cœur de Campoamor, CSC Purple Mouse offre un environnement exclusif pour les amateurs de cannabis. Notre club propose un espace sophistiqué où les membres peuvent profiter de produits de qualité premium dans une atmosphère sûre et accueillante.",
      hours: "Heures d'Ouverture",
      hoursTime: "Tous les Jours 10h00 - 12h00",
      contact: "Informations de Contact",
      address: "Adresse",
      addressText: "Calle Isla Menorca 5, Campoamor",
      phone: "Téléphone",
      phoneText: "+34 611 303 260",
      membership: "Adhésion",
      membershipText: "Membres privés uniquement",
      features: [
        "Sélection Cannabis Premium",
        "Espaces Lounge Confortables",
        "Conseils d'Experts",
        "Environnement Sûr et Discret"
      ]
    },
    es: {
      title: "Visita Nuestro Club",
      subtitle: "Experimenta la Cultura Cannabis Premium",
      description: "Ubicado en el corazón de Campoamor, CSC Purple Mouse ofrece un ambiente exclusivo para entusiastas del cannabis. Nuestro club proporciona un espacio sofisticado donde los miembros pueden disfrutar productos de calidad premium en una atmósfera segura y acogedora.",
      hours: "Horarios de Apertura",
      hoursTime: "Todos los Días 10:00 AM - 12:00 PM",
      contact: "Información de Contacto",
      address: "Dirección",
      addressText: "Calle Isla Menorca 5, Campoamor",
      phone: "Teléfono",
      phoneText: "+34 611 303 260",
      membership: "Membresía",
      membershipText: "Solo miembros privados",
      features: [
        "Selección Cannabis Premium",
        "Áreas de Descanso Cómodas",
        "Guía de Personal Experto",
        "Ambiente Seguro y Discreto"
      ]
    }
  };

  const texts = infoTexts[currentLang as keyof typeof infoTexts];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-6xl font-bold text-gradient-hero mb-4 font-playfair">
            {texts.title}
          </h2>
          <p className="text-xl text-gradient-purple font-medium mb-6">
            {texts.subtitle}
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {texts.description}
          </p>
        </div>

        {/* Video Section */}
        <div className="mb-16 flex justify-center">
          <div className="w-full max-w-sm mx-auto">
            <video
              className="w-full h-auto rounded-2xl shadow-2xl"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src={purpleVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {/* Opening Hours */}
          <div className="card-premium animate-slide-up">
            <div className="flex items-center mb-4">
              <div className="p-3 rounded-full bg-gradient-purple mr-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gradient-purple">
                {texts.hours}
              </h3>
            </div>
            <p className="text-lg font-medium text-foreground">
              {texts.hoursTime}
            </p>
          </div>

          {/* Contact */}
          <div className="card-premium animate-slide-up">
            <div className="flex items-center mb-4">
              <div className="p-3 rounded-full bg-gradient-green mr-4">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gradient-green">
                {texts.phone}
              </h3>
            </div>
            <a 
              href="tel:+34611303260"
              className="text-lg font-medium text-foreground hover:text-primary transition-colors duration-300"
            >
              {texts.phoneText}
            </a>
          </div>

          {/* Address */}
          <div className="card-premium animate-slide-up md:col-span-2 lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="p-3 rounded-full bg-gradient-hero mr-4">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gradient-hero">
                {texts.address}
              </h3>
            </div>
            <p className="text-lg font-medium text-foreground">
              {texts.addressText}
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 rounded-3xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-gradient-hero mb-8 font-playfair">
            {texts.membership}
          </h3>
          <p className="text-center text-lg text-muted-foreground mb-12">
            {texts.membershipText}
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {texts.features.map((feature, index) => (
              <div key={index} className="card-glass text-center animate-slide-up">
                <div className="w-12 h-12 bg-gradient-hero rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <p className="font-medium text-foreground">{feature}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ClubInfo;