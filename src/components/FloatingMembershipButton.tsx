import { useState } from 'react';
import { UserPlus } from 'lucide-react';
import MembershipForm from './MembershipForm';

interface FloatingMembershipButtonProps {
  currentLang: string;
}

const FloatingMembershipButton = ({ currentLang }: FloatingMembershipButtonProps) => {
  const [isMembershipFormOpen, setIsMembershipFormOpen] = useState(false);

  const buttonTexts = {
    en: "Become a Member",
    fr: "Devenir Membre", 
    es: "Hacerse Miembro"
  };

  const text = buttonTexts[currentLang as keyof typeof buttonTexts] || buttonTexts.en;

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsMembershipFormOpen(true)}
        className="fixed bottom-6 right-6 z-50 group"
        aria-label={text}
      >
        <div className="relative">
          {/* Button */}
          <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-glow rounded-full shadow-elegant hover:shadow-glow transition-all duration-300 flex items-center justify-center group-hover:scale-110 animate-pulse">
            <UserPlus className="w-7 h-7 text-white" />
          </div>
          
          {/* Tooltip */}
          <div className="absolute right-full top-1/2 transform -translate-y-1/2 mr-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="bg-black/90 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap border border-white/10">
              {text}
              <div className="absolute top-1/2 left-full transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-black/90 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
            </div>
          </div>
          
          {/* Pulse ring animation */}
          <div className="absolute inset-0 rounded-full bg-primary/30 animate-ping"></div>
        </div>
      </button>

      {/* Membership Form Modal */}
      <MembershipForm
        isOpen={isMembershipFormOpen}
        onClose={() => setIsMembershipFormOpen(false)}
        currentLang={currentLang}
      />
    </>
  );
};

export default FloatingMembershipButton;