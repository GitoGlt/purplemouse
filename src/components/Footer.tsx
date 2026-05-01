import { MapPin, Phone, Clock, Instagram } from 'lucide-react';
import { useState } from 'react';
import logo from '@/assets/logo.png';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface FooterProps {
  currentLang: string;
}

const Footer = ({ currentLang }: FooterProps) => {
  const footerTexts = {
    en: {
      clubName: "CSC Purple Mouse",
      tagline: "Premium Cannabis Social Club",
      contact: "Contact",
      hours: "Hours",
      hoursTime: "Every Day 10:00 AM - 12:00 PM",
      address: "Calle Isla Menorca 5, Campoamor",
      phone: "+34 611 303 260",
      follow: "Follow Us",
      rights: "All rights reserved",
      disclaimer: "This is a private members-only cannabis social club. Must be 18+ and comply with local laws.",
      links: {
        privacy: "Privacy Policy",
        terms: "Terms of Service",
        membership: "Membership"
      },
      termsContent: {
        title: "Terms of Service & Privacy Policy - CSC Purple Mouse",
        content: `
          1. MEMBERSHIP CONDITIONS
          - Membership is restricted to adults aged 18 and over
          - Valid identification required for membership registration
          - Membership is personal and non-transferable
          - Annual membership fee required

          2. CLUB RULES
          - Cannabis consumption only permitted within club premises
          - Prohibition of resale or distribution of products outside the premises
          - Mandatory respect for other members and staff
          - Compliance with club capacity and opening hours

          3. LEGAL COMPLIANCE
          - All activities must comply with local and national laws
          - Members are responsible for their own legal compliance
          - The club operates within the legal framework of Spanish cannabis social clubs
          - Members must not drive under the influence

          4. DATA PROTECTION & PRIVACY (GDPR)
          - Personal information collected via membership form is used solely for membership processing
          - Data is transmitted securely via EmailJS and stored confidentially
          - Information is not shared with third parties except as required by law
          - Members have the right to access, modify, or delete their personal data
          - Contact us at cscpurplemouse5@gmail.com for data requests

          5. CLUB PRIVACY RULES
          - Member information and activities are kept strictly confidential
          - Photography, recording, or sharing of member information is prohibited without consent
          - Discretion and confidentiality are expected from all members
          - Social media posting about club activities is discouraged

          6. PENALTIES & TERMINATION
          - Violation of rules may result in temporary suspension or permanent termination
          - Serious violations (illegal activities, disrespect) result in immediate termination
          - No refunds for terminated or suspended memberships
          - Club reserves the right to refuse service

          7. LIABILITY
          - Members consume cannabis products at their own risk
          - Club is not responsible for personal effects or health issues
          - Members must inform of any medical conditions affecting consumption
        `
      }
    },
    fr: {
      clubName: "CSC Purple Mouse",
      tagline: "Club Social Cannabis Premium",
      contact: "Contact",
      hours: "Heures",
      hoursTime: "Tous les Jours 10h00 - 12h00",
      address: "Calle Isla Menorca 5, Campoamor",
      phone: "+34 611 303 260",
      follow: "Suivez-Nous",
      rights: "Tous droits réservés",
      disclaimer: "Ceci est un club social de cannabis privé réservé aux membres. Doit être 18+ et se conformer aux lois locales.",
      links: {
        privacy: "Politique de Confidentialité",
        terms: "Conditions d'Utilisation",
        membership: "Adhésion"
      },
      termsContent: {
        title: "Conditions d'Utilisation & Politique de Confidentialité - CSC Purple Mouse",
        content: `
          1. CONDITIONS D'ADHÉSION
          - L'adhésion est réservée aux adultes âgés de 18 ans et plus
          - Pièce d'identité valide requise pour l'inscription
          - L'adhésion est personnelle et non transférable
          - Cotisation annuelle obligatoire

          2. RÈGLES DU CLUB
          - Consommation de cannabis uniquement dans l'enceinte du club
          - Interdiction de revente ou distribution des produits à l'extérieur
          - Respect obligatoire des autres membres et du personnel
          - Respect de la capacité d'accueil et des horaires d'ouverture

          3. CONFORMITÉ LÉGALE
          - Toutes les activités doivent respecter les lois locales et nationales
          - Les membres sont responsables de leur propre conformité légale
          - Le club opère dans le cadre légal des clubs sociaux de cannabis espagnols
          - Interdiction de conduire sous influence

          4. PROTECTION DES DONNÉES & CONFIDENTIALITÉ (RGPD)
          - Les informations personnelles collectées via le formulaire d'adhésion sont utilisées uniquement pour le traitement de l'adhésion
          - Les données sont transmises sécurisement via EmailJS et stockées confidentiellement
          - Les informations ne sont pas partagées avec des tiers sauf obligation légale
          - Les membres ont le droit d'accéder, modifier ou supprimer leurs données personnelles
          - Nous contacter à cscpurplemouse5@gmail.com pour toute demande concernant vos données

          5. RÈGLES DE CONFIDENTIALITÉ DU CLUB
          - Les informations et activités des membres sont strictement confidentielles
          - Photographie, enregistrement ou partage d'informations membres interdits sans consentement
          - Discrétion et confidentialité exigées de tous les membres
          - Publication sur réseaux sociaux concernant les activités du club déconseillée

          6. SANCTIONS & RÉSILIATION
          - La violation des règles peut entraîner une suspension temporaire ou résiliation permanente
          - Violations graves (activités illégales, manque de respect) entraînent une résiliation immédiate
          - Aucun remboursement pour les adhésions résiliées ou suspendues
          - Le club se réserve le droit de refuser le service

          7. RESPONSABILITÉ
          - Les membres consomment les produits cannabis à leurs propres risques
          - Le club n'est pas responsable des effets personnels ou problèmes de santé
          - Les membres doivent informer de toute condition médicale affectant la consommation
        `
      }
    },
    es: {
      clubName: "CSC Purple Mouse",
      tagline: "Club Social de Cannabis Premium",
      contact: "Contacto",
      hours: "Horarios",
      hoursTime: "Todos los Días 10:00 AM - 12:00 PM",
      address: "Calle Isla Menorca 5, Campoamor",
      phone: "+34 611 303 260",
      follow: "Síguenos",
      rights: "Todos los derechos reservados",
      disclaimer: "Este es un club social de cannabis privado solo para miembros. Debe ser mayor de 18 años y cumplir con las leyes locales.",
      links: {
        privacy: "Política de Privacidad",
        terms: "Términos de Servicio",
        membership: "Membresía"
      },
      termsContent: {
        title: "Términos de Servicio y Política de Privacidad - CSC Purple Mouse",
        content: `
          1. CONDICIONES DE MEMBRESÍA
          - La membresía está restringida a adultos mayores de 18 años
          - Se requiere identificación válida para el registro de membresía
          - La membresía es personal e intransferible
          - Cuota anual de membresía requerida

          2. REGLAS DEL CLUB
          - Consumo de cannabis solo permitido dentro de las instalaciones del club
          - Prohibida la reventa o distribución de productos fuera de las instalaciones
          - Respeto obligatorio hacia otros miembros y personal
          - Cumplimiento de aforo y horarios de apertura

          3. CUMPLIMIENTO LEGAL
          - Todas las actividades deben cumplir con las leyes locales y nacionales
          - Los miembros son responsables de su propio cumplimiento legal
          - El club opera dentro del marco legal de los clubes sociales de cannabis españoles
          - Prohibido conducir bajo los efectos

          4. PROTECCIÓN DE DATOS Y PRIVACIDAD (RGPD)
          - La información personal recopilada vía formulario de membresía se usa únicamente para procesar la membresía
          - Los datos se transmiten de forma segura vía EmailJS y se almacenan confidencialmente
          - La información no se comparte con terceros excepto por obligación legal
          - Los miembros tienen derecho a acceder, modificar o eliminar sus datos personales
          - Contacta con nosotros en cscpurplemouse5@gmail.com para solicitudes sobre tus datos

          5. REGLAS DE PRIVACIDAD DEL CLUB
          - La información y actividades de los miembros se mantienen estrictamente confidenciales
          - Prohibida fotografía, grabación o compartir información de miembros sin consentimiento
          - Se espera discreción y confidencialidad de todos los miembros
          - Se desaconseja publicar en redes sociales sobre actividades del club

          6. SANCIONES Y TERMINACIÓN
          - La violación de reglas puede resultar en suspensión temporal o terminación permanente
          - Violaciones graves (actividades ilegales, falta de respeto) resultan en terminación inmediata
          - No hay reembolsos por membresías terminadas o suspendidas
          - El club se reserva el derecho a rechazar el servicio

          7. RESPONSABILIDAD
          - Los miembros consumen productos de cannabis bajo su propio riesgo
          - El club no es responsable de pertenencias personales o problemas de salud
          - Los miembros deben informar de cualquier condición médica que afecte el consumo
        `
      }
    }
  };

  const texts = footerTexts[currentLang as keyof typeof footerTexts];

  return (
    <footer id="contact" className="bg-gradient-to-b from-black/90 to-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src={logo} 
                alt="CSC Purple Mouse" 
                className="h-12 w-12 rounded-full object-cover animate-float shadow-lg"
              />
              <div>
                <h3 className="text-2xl font-bold text-gradient-hero font-playfair">
                  {texts.clubName}
                </h3>
                <p className="text-sm text-white/70">{texts.tagline}</p>
              </div>
            </div>
            <p className="text-white/80 leading-relaxed mb-6 max-w-md">
              {texts.disclaimer}
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/purple_mouse_csc?igsh=eXlxNHRlbWJsOGd1" 
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/10 hover:bg-primary/20 transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-semibold text-gradient-purple mb-6">
              {texts.contact}
            </h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-glow mt-1 flex-shrink-0" />
                <p className="text-white/80">{texts.address}</p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-secondary-glow flex-shrink-0" />
                <a 
                  href="tel:+34611303260"
                  className="text-white/80 hover:text-white transition-colors duration-300"
                >
                  {texts.phone}
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                <p className="text-white/80">{texts.hoursTime}</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold text-gradient-green mb-6">
              Links
            </h4>
            <div className="space-y-3">
              <a href="#home" className="block text-white/80 hover:text-white transition-colors duration-300">
                Home
              </a>
              <a href="#about" className="block text-white/80 hover:text-white transition-colors duration-300">
                About
              </a>
              <a href="#menu" className="block text-white/80 hover:text-white transition-colors duration-300">
                Menu
              </a>
              <a href="#contact" className="block text-white/80 hover:text-white transition-colors duration-300">
                Contact
              </a>
            </div>
          </div>
        </div>

        {/* Google Maps Section */}
        <div className="mb-8">
          <h4 className="text-2xl font-semibold text-gradient-hero mb-6 text-center font-playfair">
            📍 Find Us
          </h4>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3152.8571543612643!2d-0.7833333846871!3d37.8666667979734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd62f7c7c7c7c7c7d%3A0x1234567890abcdef!2sCalle%20Isla%20Menorca%2C%205%2C%20Campoamor%2C%20Spain!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[300px]"
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/60 text-sm">
              © 2024 CSC Purple Mouse. {texts.rights}
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-white/60 hover:text-white transition-colors duration-300">
                {texts.links.privacy}
              </a>
              <Dialog>
                <DialogTrigger asChild>
                  <button className="text-white/60 hover:text-white transition-colors duration-300 cursor-pointer">
                    {texts.links.terms}
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-bold text-gradient-hero">
                      {texts.termsContent.title}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="mt-4 text-sm leading-relaxed whitespace-pre-line">
                    {texts.termsContent.content}
                  </div>
                </DialogContent>
              </Dialog>
              <a href="#" className="text-white/60 hover:text-white transition-colors duration-300">
                {texts.links.membership}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;