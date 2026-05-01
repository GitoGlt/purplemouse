interface PurpleGameProps {
  currentLang: string;
}

const PurpleGame = ({ currentLang }: PurpleGameProps) => {
  const texts = {
    title: {
      en: 'Purple Game',
      fr: 'Jeu Purple',
      es: 'Juego Purple'
    },
    subtitle: {
      en: 'Take a break and enjoy our bubble game',
      fr: 'Faites une pause et profitez de notre jeu de bulles',
      es: 'Tómate un descanso y disfruta de nuestro juego de burbujas'
    }
  };

  const getText = (key: keyof typeof texts) => texts[key][currentLang as keyof typeof texts[typeof key]];

  return (
    <section id="game" className="py-20 bg-gradient-to-b from-background to-background/80">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient-hero mb-4 font-playfair">
            {getText('title')}
          </h2>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            {getText('subtitle')}
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl border border-border/50 p-8 shadow-glow">
            <div className="w-full min-h-[500px] flex items-center justify-center rounded-xl overflow-hidden">
              <iframe 
                src="https://cdn.htmlgames.com/ConnectTheBubbles/"
                width="100%" 
                height="500"
                style={{ border: 'none', minHeight: '500px' }}
                title="Connect The Bubbles Game"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PurpleGame;