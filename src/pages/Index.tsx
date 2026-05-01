import { useState } from 'react';
import Navigation from '@/components/Navigation';
import VideoHero from '@/components/VideoHero';
import ClubInfo from '@/components/ClubInfo';
import PurpleGame from '@/components/PurpleGame';
import StrainMenu from '@/components/StrainMenu';
import Footer from '@/components/Footer';
import FloatingMembershipButton from '@/components/FloatingMembershipButton';

const Index = () => {
  const [currentLang, setCurrentLang] = useState('en');

  return (
    <div className="min-h-screen bg-background">
      <Navigation 
        currentLang={currentLang} 
        onLangChange={setCurrentLang}
      />
      
      <VideoHero currentLang={currentLang} />
      
      <ClubInfo currentLang={currentLang} />
      
      <PurpleGame currentLang={currentLang} />
      
      <StrainMenu currentLang={currentLang} />
      
      <Footer currentLang={currentLang} />
      
      {/* Floating Membership Button */}
      <FloatingMembershipButton currentLang={currentLang} />
    </div>
  );
};

export default Index;
