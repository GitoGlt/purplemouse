import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { X, Cannabis, Sparkles, Zap, Heart, Brain, Moon } from 'lucide-react';

// Import strain images
import gelatoImg from '@/assets/strains/gelato.jpg';
import lcgImg from '@/assets/strains/lcg.png';
import redVelvetImg from '@/assets/strains/red-velvet.jpg';
import runtzImg from '@/assets/strains/runtz.jpg';
import amnesiaImg from '@/assets/strains/amnesia.jpg';
import superBoofImg from '@/assets/strains/super-boof.png';
import mimosaImg from '@/assets/strains/mimosa.png';
import macImg from '@/assets/strains/mac.jpg';
import cherryRopeImg from '@/assets/strains/cherry-rope.png';
import laBombaImg from '@/assets/strains/la-bomba.jpg';
import ogKushImg from '@/assets/strains/og-kush.png';

interface Strain {
  id: string;
  name: string;
  emoji: string;
  type: string;
  genetics: string;
  thc: string;
  terpenes: string[];
  aromas: string[];
  flavors: string[];
  positiveEffects: string[];
  negativeEffects: string[];
  medicalUses: string[];
  description: string;
  note?: string;
  image: string;
}

// Strain data with translations
const strainsData = {
  fr: [
    {
      id: 'gelato',
      name: 'Gelato',
      emoji: '🍨',
      type: 'Hybride équilibré (50% indica / 50% sativa)',
      genetics: 'Sunset Sherbet x Thin Mint Girl Scout Cookies',
      thc: '20-25% (jusqu\'à 27%)',
      terpenes: ['Caryophyllene', 'Limonene', 'Myrcene'],
      aromas: ['Fruité', 'Crémeux', 'Terreux', 'Dessert glacé'],
      flavors: ['Sucré', 'Agrumes', 'Vanille', 'Baies'],
      positiveEffects: ['Euphorie', 'Relaxation', 'Créativité', 'Concentration'],
      negativeEffects: ['Bouche sèche', 'Yeux rouges', 'Légère paranoïa à fortes doses'],
      medicalUses: ['Stress', 'Dépression', 'Douleur chronique', 'Fatigue'],
      description: 'Gelato est une variété hybride équilibrée créée par Cookie Fam Genetics. Elle combine les meilleures caractéristiques de ses parents pour offrir un high créatif et relaxant. Son goût unique rappelle vraiment le dessert glacé.',
      note: 'Parfaite pour les soirées créatives ou les moments de détente.',
      image: gelatoImg
    },
    {
      id: 'lcg',
      name: 'LCG (London Cookies Gelato)',
      emoji: '🍪',
      type: 'Hybride dominance indica (70% indica / 30% sativa)',
      genetics: 'London Pound Cake x GSC x Gelato',
      thc: '24-28%',
      terpenes: ['Limonene', 'Caryophyllene', 'Linalool'],
      aromas: ['Vanille', 'Noisette', 'Fruité', 'Diesel'],
      flavors: ['Cookie', 'Crème', 'Fruits rouges', 'Épicé'],
      positiveEffects: ['Relaxation profonde', 'Euphorie', 'Créativité', 'Bonheur'],
      negativeEffects: ['Bouche sèche', 'Yeux secs', 'Somnolence'],
      medicalUses: ['Insomnie', 'Stress', 'Douleur', 'Perte d\'appétit'],
      description: 'LCG est un croisement puissant de trois variétés légendaires. Cette indica dominante offre une relaxation corporelle intense tout en maintenant une clarté mentale créative.',
      image: lcgImg
    },
    {
      id: 'redvelvet',
      name: 'Red Velvet',
      emoji: '🧁',
      type: 'Hybride équilibré (50% indica / 50% sativa)',
      genetics: 'Lemon Cherry Gelato x Pinkchello',
      thc: '22-26%',
      terpenes: ['Myrcene', 'Limonene', 'Pinene'],
      aromas: ['Cerise', 'Chocolat', 'Vanille', 'Terreux'],
      flavors: ['Sucré', 'Fruits rouges', 'Crémeux', 'Légèrement épicé'],
      positiveEffects: ['Équilibre', 'Créativité', 'Socialisation', 'Relaxation légère'],
      negativeEffects: ['Bouche sèche', 'Légère anxiété à fortes doses'],
      medicalUses: ['Stress', 'Fatigue', 'Dépression légère', 'Douleur modérée'],
      description: 'Red Velvet est un hybride parfaitement équilibré qui combine le meilleur des deux mondes. Son profil aromatique unique rappelle le fameux gâteau red velvet.',
      image: redVelvetImg
    },
    {
      id: 'runtz',
      name: 'Runtz',
      emoji: '🍭',
      type: 'Hybride équilibré (50% indica / 50% sativa)',
      genetics: 'Zkittlez x Gelato',
      thc: '23-29%',
      terpenes: ['Caryophyllene', 'Limonene', 'Linalool'],
      aromas: ['Fruité', 'Tropical', 'Sucré', 'Agrumes'],
      flavors: ['Bonbon', 'Fruits tropicaux', 'Crémeux', 'Sucré'],
      positiveEffects: ['Euphorie', 'Relaxation', 'Créativité', 'Bonheur'],
      negativeEffects: ['Bouche sèche', 'Yeux rouges', 'Paranoïa potentielle'],
      medicalUses: ['Stress', 'Anxiété', 'Dépression', 'Douleur chronique'],
      description: 'Runtz est devenue une variété culte grâce à son goût exceptionnel de bonbon fruité et ses effets équilibrés. Une expérience gustative inoubliable.',
      note: 'Variété hautement recherchée pour son profil terpénique unique.',
      image: runtzImg
    },
    {
      id: 'amnesia',
      name: 'Amnesia',
      emoji: '🧠',
      type: 'Sativa dominante (70% sativa / 30% indica)',
      genetics: 'South Asian x Jamaican Landrace',
      thc: '20-25%',
      terpenes: ['Terpinolene', 'Myrcene', 'Pinene'],
      aromas: ['Citron', 'Terreux', 'Épicé', 'Herbal'],
      flavors: ['Agrumes', 'Herbes', 'Épicé', 'Terreux'],
      positiveEffects: ['Énergie', 'Créativité', 'Focus', 'Euphorie'],
      negativeEffects: ['Bouche sèche', 'Anxiété', 'Paranoïa'],
      medicalUses: ['Dépression', 'Fatigue', 'Stress', 'Manque d\'appétit'],
      description: 'Amnesia est une sativa classique européenne, réputée pour ses effets énergisants et créatifs. Parfaite pour la journée et les activités créatives.',
      image: amnesiaImg
    },
    {
      id: 'superboof',
      name: 'Super Boof',
      emoji: '💨',
      type: 'Indica dominante (70% indica / 30% sativa)',
      genetics: 'Black Cherry Punch x Tropicana Cookies',
      thc: '25-30%',
      terpenes: ['Myrcene', 'Caryophyllene', 'Limonene'],
      aromas: ['Fruité', 'Tropical', 'Diesel', 'Terreux'],
      flavors: ['Cerise', 'Tropical', 'Gazeux', 'Sucré'],
      positiveEffects: ['Relaxation intense', 'Euphorie', 'Soulagement corporel', 'Bonheur'],
      negativeEffects: ['Forte somnolence', 'Bouche sèche', 'Couch-lock'],
      medicalUses: ['Insomnie sévère', 'Douleur chronique', 'Stress intense', 'Spasmes musculaires'],
      description: 'Super Boof est une indica puissante parfaite pour la fin de journée. Ses effets relaxants intenses en font un choix idéal pour la détente profonde.',
      note: 'Attention : variété très puissante, dosage modéré recommandé.',
      image: superBoofImg
    },
    {
      id: 'mimosa',
      name: 'Mimosa',
      emoji: '🥂',
      type: 'Sativa dominante (70% sativa / 30% indica)',
      genetics: 'Clementine x Purple Punch',
      thc: '19-27%',
      terpenes: ['Beta-Pinene', 'Beta-Caryophyllene', 'Linalool'],
      aromas: ['Agrumes', 'Tropical', 'Floral', 'Sucré'],
      flavors: ['Orange', 'Fruits tropicaux', 'Floral', 'Légèrement épicé'],
      positiveEffects: ['Énergie', 'Bonheur', 'Créativité', 'Socialisation'],
      negativeEffects: ['Bouche sèche', 'Anxiété légère', 'Agitation'],
      medicalUses: ['Dépression', 'Fatigue', 'Stress', 'Troubles de l\'attention'],
      description: 'Mimosa est parfaite pour commencer la journée avec énergie et bonne humeur. Son goût d\'agrumes rafraîchissant accompagne des effets uplifting.',
      image: mimosaImg
    },
    {
      id: 'mac',
      name: 'MAC (Miracle Alien Cookies)',
      emoji: '👽',
      type: 'Hybride équilibré (50% indica / 50% sativa)',
      genetics: 'Alien Cookies x (Colombian x Starfighter)',
      thc: '20-23%',
      terpenes: ['Limonene', 'Caryophyllene', 'Linalool'],
      aromas: ['Citron', 'Épicé', 'Herbal', 'Diesel'],
      flavors: ['Agrumes', 'Orange', 'Vanille', 'Épicé'],
      positiveEffects: ['Équilibre parfait', 'Créativité', 'Focus', 'Relaxation'],
      negativeEffects: ['Bouche sèche', 'Yeux secs'],
      medicalUses: ['Stress', 'Anxiété', 'Douleur modérée', 'Fatigue'],
      description: 'MAC offre un équilibre parfait entre relaxation et stimulation mentale. Une variété polyvalente appréciée pour sa consistance et sa qualité.',
      image: macImg
    },
    {
      id: 'cherryrope',
      name: 'Cherry Rope',
      emoji: '🍒',
      type: 'Indica dominante (60% indica / 40% sativa)',
      genetics: 'Cherry Pie x Rope (Rare Dankness)',
      thc: '18-24%',
      terpenes: ['Myrcene', 'Pinene', 'Caryophyllene'],
      aromas: ['Cerise', 'Sucré', 'Terreux', 'Pin'],
      flavors: ['Cerise douce', 'Fruits rouges', 'Terreux', 'Légèrement épicé'],
      positiveEffects: ['Relaxation', 'Euphorie douce', 'Créativité', 'Soulagement corporel'],
      negativeEffects: ['Bouche sèche', 'Somnolence légère'],
      medicalUses: ['Douleur', 'Stress', 'Insomnie légère', 'Inflammation'],
      description: 'Cherry Rope combine la douceur fruitée de Cherry Pie avec la robustesse de Rope. Une indica relaxante avec un profil aromatique délicieux.',
      image: cherryRopeImg
    },
    {
      id: 'labomba',
      name: 'La Bomba',
      emoji: '💣',
      type: 'Indica dominante (80% indica / 20% sativa)',
      genetics: 'THC Bomb x Big Bomb',
      thc: '20-25%',
      terpenes: ['Myrcene', 'Caryophyllene', 'Limonene'],
      aromas: ['Terreux', 'Épicé', 'Sucré', 'Diesel'],
      flavors: ['Épicé', 'Terreux', 'Sucré', 'Légèrement citronné'],
      positiveEffects: ['Relaxation profonde', 'Euphorie', 'Soulagement corporel', 'Tranquillité'],
      negativeEffects: ['Forte somnolence', 'Bouche sèche', 'Couch-lock'],
      medicalUses: ['Insomnie', 'Douleur chronique', 'Spasmes', 'Stress sévère'],
      description: 'La Bomba est une indica puissante qui justifie son nom explosif. Parfaite pour une relaxation profonde et un sommeil réparateur.',
      note: 'Variété très puissante - idéale pour le soir uniquement.',
      image: laBombaImg
    },
    {
      id: 'ogkush',
      name: 'OG Kush',
      emoji: '👑',
      type: 'Hybride indica dominante (75% indica / 25% sativa)',
      genetics: 'Chemdawg x Lemon Thai x Pakistani Kush',
      thc: '20-26%',
      terpenes: ['Myrcene', 'Limonene', 'Caryophyllene'],
      aromas: ['Diesel', 'Citron', 'Pin', 'Terreux'],
      flavors: ['Diesel', 'Citron', 'Épicé', 'Terreux'],
      positiveEffects: ['Relaxation', 'Euphorie', 'Bonheur'],
      negativeEffects: ['Bouche sèche', 'Paranoïa à fortes doses'],
      medicalUses: ['Stress', 'Douleur', 'Insomnie', 'Anxiété'],
      description: 'OG Kush est une variété classique des années 90, originaire de Californie. Elle est connue pour son arôme distinctif de diesel et de citron, ainsi que pour son effet relaxant mais clair. Elle est à l\'origine de nombreuses souches modernes.',
      note: 'Une des variétés les plus influentes de l\'histoire du cannabis.',
      image: ogKushImg
    }
  ],
  en: [
    {
      id: 'gelato',
      name: 'Gelato',
      emoji: '🍨',
      type: 'Balanced Hybrid (50% indica / 50% sativa)',
      genetics: 'Sunset Sherbet x Thin Mint Girl Scout Cookies',
      thc: '20-25% (up to 27%)',
      terpenes: ['Caryophyllene', 'Limonene', 'Myrcene'],
      aromas: ['Fruity', 'Creamy', 'Earthy', 'Ice cream dessert'],
      flavors: ['Sweet', 'Citrus', 'Vanilla', 'Berries'],
      positiveEffects: ['Euphoria', 'Relaxation', 'Creativity', 'Focus'],
      negativeEffects: ['Dry mouth', 'Red eyes', 'Slight paranoia at high doses'],
      medicalUses: ['Stress', 'Depression', 'Chronic pain', 'Fatigue'],
      description: 'Gelato is a balanced hybrid variety created by Cookie Fam Genetics. It combines the best characteristics of its parents to offer a creative and relaxing high. Its unique taste really reminds of ice cream dessert.',
      note: 'Perfect for creative evenings or relaxation moments.',
      image: gelatoImg
    },
    {
      id: 'lcg',
      name: 'LCG (London Cookies Gelato)',
      emoji: '🍪',
      type: 'Indica dominant hybrid (70% indica / 30% sativa)',
      genetics: 'London Pound Cake x GSC x Gelato',
      thc: '24-28%',
      terpenes: ['Limonene', 'Caryophyllene', 'Linalool'],
      aromas: ['Vanilla', 'Nutty', 'Fruity', 'Diesel'],
      flavors: ['Cookie', 'Cream', 'Red berries', 'Spicy'],
      positiveEffects: ['Deep relaxation', 'Euphoria', 'Creativity', 'Happiness'],
      negativeEffects: ['Dry mouth', 'Dry eyes', 'Drowsiness'],
      medicalUses: ['Insomnia', 'Stress', 'Pain', 'Loss of appetite'],
      description: 'LCG is a powerful cross of three legendary varieties. This indica-dominant strain offers intense body relaxation while maintaining creative mental clarity.',
      image: lcgImg
    },
    {
      id: 'redvelvet',
      name: 'Red Velvet',
      emoji: '🧁',
      type: 'Balanced Hybrid (50% indica / 50% sativa)',
      genetics: 'Lemon Cherry Gelato x Pinkchello',
      thc: '22-26%',
      terpenes: ['Myrcene', 'Limonene', 'Pinene'],
      aromas: ['Cherry', 'Chocolate', 'Vanilla', 'Earthy'],
      flavors: ['Sweet', 'Red berries', 'Creamy', 'Slightly spicy'],
      positiveEffects: ['Balance', 'Creativity', 'Socialization', 'Light relaxation'],
      negativeEffects: ['Dry mouth', 'Slight anxiety at high doses'],
      medicalUses: ['Stress', 'Fatigue', 'Mild depression', 'Moderate pain'],
      description: 'Red Velvet is a perfectly balanced hybrid that combines the best of both worlds. Its unique aromatic profile recalls the famous red velvet cake.',
      image: redVelvetImg
    },
    {
      id: 'runtz',
      name: 'Runtz',
      emoji: '🍭',
      type: 'Balanced Hybrid (50% indica / 50% sativa)',
      genetics: 'Zkittlez x Gelato',
      thc: '23-29%',
      terpenes: ['Caryophyllene', 'Limonene', 'Linalool'],
      aromas: ['Fruity', 'Tropical', 'Sweet', 'Citrus'],
      flavors: ['Candy', 'Tropical fruits', 'Creamy', 'Sweet'],
      positiveEffects: ['Euphoria', 'Relaxation', 'Creativity', 'Happiness'],
      negativeEffects: ['Dry mouth', 'Red eyes', 'Potential paranoia'],
      medicalUses: ['Stress', 'Anxiety', 'Depression', 'Chronic pain'],
      description: 'Runtz has become a cult variety thanks to its exceptional fruity candy taste and balanced effects. An unforgettable taste experience.',
      note: 'Highly sought-after variety for its unique terpene profile.',
      image: runtzImg
    },
    {
      id: 'amnesia',
      name: 'Amnesia',
      emoji: '🧠',
      type: 'Sativa dominant (70% sativa / 30% indica)',
      genetics: 'South Asian x Jamaican Landrace',
      thc: '20-25%',
      terpenes: ['Terpinolene', 'Myrcene', 'Pinene'],
      aromas: ['Lemon', 'Earthy', 'Spicy', 'Herbal'],
      flavors: ['Citrus', 'Herbs', 'Spicy', 'Earthy'],
      positiveEffects: ['Energy', 'Creativity', 'Focus', 'Euphoria'],
      negativeEffects: ['Dry mouth', 'Anxiety', 'Paranoia'],
      medicalUses: ['Depression', 'Fatigue', 'Stress', 'Lack of appetite'],
      description: 'Amnesia is a classic European sativa, renowned for its energizing and creative effects. Perfect for daytime and creative activities.',
      image: amnesiaImg
    },
    {
      id: 'superboof',
      name: 'Super Boof',
      emoji: '💨',
      type: 'Indica dominant (70% indica / 30% sativa)',
      genetics: 'Black Cherry Punch x Tropicana Cookies',
      thc: '25-30%',
      terpenes: ['Myrcene', 'Caryophyllene', 'Limonene'],
      aromas: ['Fruity', 'Tropical', 'Diesel', 'Earthy'],
      flavors: ['Cherry', 'Tropical', 'Gassy', 'Sweet'],
      positiveEffects: ['Intense relaxation', 'Euphoria', 'Body relief', 'Happiness'],
      negativeEffects: ['Heavy drowsiness', 'Dry mouth', 'Couch-lock'],
      medicalUses: ['Severe insomnia', 'Chronic pain', 'Intense stress', 'Muscle spasms'],
      description: 'Super Boof is a powerful indica perfect for end of day. Its intense relaxing effects make it an ideal choice for deep relaxation.',
      note: 'Warning: very potent variety, moderate dosage recommended.',
      image: superBoofImg
    },
    {
      id: 'mimosa',
      name: 'Mimosa',
      emoji: '🥂',
      type: 'Sativa dominant (70% sativa / 30% indica)',
      genetics: 'Clementine x Purple Punch',
      thc: '19-27%',
      terpenes: ['Beta-Pinene', 'Beta-Caryophyllene', 'Linalool'],
      aromas: ['Citrus', 'Tropical', 'Floral', 'Sweet'],
      flavors: ['Orange', 'Tropical fruits', 'Floral', 'Slightly spicy'],
      positiveEffects: ['Energy', 'Happiness', 'Creativity', 'Socialization'],
      negativeEffects: ['Dry mouth', 'Mild anxiety', 'Restlessness'],
      medicalUses: ['Depression', 'Fatigue', 'Stress', 'Attention disorders'],
      description: 'Mimosa is perfect for starting the day with energy and good mood. Its refreshing citrus taste accompanies uplifting effects.',
      image: mimosaImg
    },
    {
      id: 'mac',
      name: 'MAC (Miracle Alien Cookies)',
      emoji: '👽',
      type: 'Balanced Hybrid (50% indica / 50% sativa)',
      genetics: 'Alien Cookies x (Colombian x Starfighter)',
      thc: '20-23%',
      terpenes: ['Limonene', 'Caryophyllene', 'Linalool'],
      aromas: ['Lemon', 'Spicy', 'Herbal', 'Diesel'],
      flavors: ['Citrus', 'Orange', 'Vanilla', 'Spicy'],
      positiveEffects: ['Perfect balance', 'Creativity', 'Focus', 'Relaxation'],
      negativeEffects: ['Dry mouth', 'Dry eyes'],
      medicalUses: ['Stress', 'Anxiety', 'Moderate pain', 'Fatigue'],
      description: 'MAC offers a perfect balance between relaxation and mental stimulation. A versatile variety appreciated for its consistency and quality.',
      image: macImg
    },
    {
      id: 'cherryrope',
      name: 'Cherry Rope',
      emoji: '🍒',
      type: 'Indica dominant (60% indica / 40% sativa)',
      genetics: 'Cherry Pie x Rope (Rare Dankness)',
      thc: '18-24%',
      terpenes: ['Myrcene', 'Pinene', 'Caryophyllene'],
      aromas: ['Cherry', 'Sweet', 'Earthy', 'Pine'],
      flavors: ['Sweet cherry', 'Red berries', 'Earthy', 'Slightly spicy'],
      positiveEffects: ['Relaxation', 'Gentle euphoria', 'Creativity', 'Body relief'],
      negativeEffects: ['Dry mouth', 'Mild drowsiness'],
      medicalUses: ['Pain', 'Stress', 'Mild insomnia', 'Inflammation'],
      description: 'Cherry Rope combines the fruity sweetness of Cherry Pie with the robustness of Rope. A relaxing indica with a delicious aromatic profile.',
      image: cherryRopeImg
    },
    {
      id: 'labomba',
      name: 'La Bomba',
      emoji: '💣',
      type: 'Indica dominant (80% indica / 20% sativa)',
      genetics: 'THC Bomb x Big Bomb',
      thc: '20-25%',
      terpenes: ['Myrcene', 'Caryophyllene', 'Limonene'],
      aromas: ['Earthy', 'Spicy', 'Sweet', 'Diesel'],
      flavors: ['Spicy', 'Earthy', 'Sweet', 'Slightly lemony'],
      positiveEffects: ['Deep relaxation', 'Euphoria', 'Body relief', 'Tranquility'],
      negativeEffects: ['Heavy drowsiness', 'Dry mouth', 'Couch-lock'],
      medicalUses: ['Insomnia', 'Chronic pain', 'Spasms', 'Severe stress'],
      description: 'La Bomba is a powerful indica that justifies its explosive name. Perfect for deep relaxation and restorative sleep.',
      note: 'Very potent variety - ideal for evening use only.',
      image: laBombaImg
    },
    {
      id: 'ogkush',
      name: 'OG Kush',
      emoji: '👑',
      type: 'Indica dominant hybrid (75% indica / 25% sativa)',
      genetics: 'Chemdawg x Lemon Thai x Pakistani Kush',
      thc: '20-26%',
      terpenes: ['Myrcene', 'Limonene', 'Caryophyllene'],
      aromas: ['Diesel', 'Lemon', 'Pine', 'Earthy'],
      flavors: ['Diesel', 'Lemon', 'Spicy', 'Earthy'],
      positiveEffects: ['Relaxation', 'Euphoria', 'Happiness'],
      negativeEffects: ['Dry mouth', 'Paranoia at high doses'],
      medicalUses: ['Stress', 'Pain', 'Insomnia', 'Anxiety'],
      description: 'OG Kush is a classic 90s variety from California. It\'s known for its distinctive diesel and lemon aroma, as well as its relaxing but clear effect. It\'s the origin of many modern strains.',
      note: 'One of the most influential varieties in cannabis history.',
      image: ogKushImg
    }
  ],
  es: [
    {
      id: 'gelato',
      name: 'Gelato',
      emoji: '🍨',
      type: 'Híbrido equilibrado (50% indica / 50% sativa)',
      genetics: 'Sunset Sherbet x Thin Mint Girl Scout Cookies',
      thc: '20-25% (hasta 27%)',
      terpenes: ['Cariofileno', 'Limoneno', 'Mirceno'],
      aromas: ['Afrutado', 'Cremoso', 'Terroso', 'Postre helado'],
      flavors: ['Dulce', 'Cítricos', 'Vainilla', 'Bayas'],
      positiveEffects: ['Euforia', 'Relajación', 'Creatividad', 'Concentración'],
      negativeEffects: ['Boca seca', 'Ojos rojos', 'Ligera paranoia a dosis altas'],
      medicalUses: ['Estrés', 'Depresión', 'Dolor crónico', 'Fatiga'],
      description: 'Gelato es una variedad híbrida equilibrada creada por Cookie Fam Genetics. Combina las mejores características de sus padres para ofrecer un efecto creativo y relajante. Su sabor único realmente recuerda al postre helado.',
      note: 'Perfecta para tardes creativas o momentos de relajación.',
      image: gelatoImg
    },
    {
      id: 'lcg',
      name: 'LCG (London Cookies Gelato)',
      emoji: '🍪',
      type: 'Híbrido dominante indica (70% indica / 30% sativa)',
      genetics: 'London Pound Cake x GSC x Gelato',
      thc: '24-28%',
      terpenes: ['Limoneno', 'Cariofileno', 'Linalool'],
      aromas: ['Vainilla', 'Nuez', 'Afrutado', 'Diésel'],
      flavors: ['Galleta', 'Crema', 'Bayas rojas', 'Especiado'],
      positiveEffects: ['Relajación profunda', 'Euforia', 'Creatividad', 'Felicidad'],
      negativeEffects: ['Boca seca', 'Ojos secos', 'Somnolencia'],
      medicalUses: ['Insomnio', 'Estrés', 'Dolor', 'Pérdida de apetito'],
      description: 'LCG es un cruce poderoso de tres variedades legendarias. Esta indica dominante ofrece una relajación corporal intensa mientras mantiene una claridad mental creativa.',
      image: lcgImg
    },
    {
      id: 'redvelvet',
      name: 'Red Velvet',
      emoji: '🧁',
      type: 'Híbrido equilibrado (50% indica / 50% sativa)',
      genetics: 'Lemon Cherry Gelato x Pinkchello',
      thc: '22-26%',
      terpenes: ['Mirceno', 'Limoneno', 'Pineno'],
      aromas: ['Cereza', 'Chocolate', 'Vainilla', 'Terroso'],
      flavors: ['Dulce', 'Frutos rojos', 'Cremoso', 'Ligeramente especiado'],
      positiveEffects: ['Equilibrio', 'Creatividad', 'Socialización', 'Relajación ligera'],
      negativeEffects: ['Boca seca', 'Ligera ansiedad a dosis altas'],
      medicalUses: ['Estrés', 'Fatiga', 'Depresión leve', 'Dolor moderado'],
      description: 'Red Velvet es un híbrido perfectamente equilibrado que combina lo mejor de ambos mundos. Su perfil aromático único recuerda al famoso pastel red velvet.',
      image: redVelvetImg
    },
    {
      id: 'runtz',
      name: 'Runtz',
      emoji: '🍭',
      type: 'Híbrido equilibrado (50% indica / 50% sativa)',
      genetics: 'Zkittlez x Gelato',
      thc: '23-29%',
      terpenes: ['Cariofileno', 'Limoneno', 'Linalool'],
      aromas: ['Afrutado', 'Tropical', 'Dulce', 'Cítricos'],
      flavors: ['Caramelo', 'Frutas tropicales', 'Cremoso', 'Dulce'],
      positiveEffects: ['Euforia', 'Relajación', 'Creatividad', 'Felicidad'],
      negativeEffects: ['Boca seca', 'Ojos rojos', 'Paranoia potencial'],
      medicalUses: ['Estrés', 'Ansiedad', 'Depresión', 'Dolor crónico'],
      description: 'Runtz se ha convertido en una variedad de culto gracias a su sabor excepcional de caramelo afrutado y efectos equilibrados. Una experiencia gustativa inolvidable.',
      note: 'Variedad muy buscada por su perfil terpénico único.',
      image: runtzImg
    },
    {
      id: 'amnesia',
      name: 'Amnesia',
      emoji: '🧠',
      type: 'Sativa dominante (70% sativa / 30% indica)',
      genetics: 'South Asian x Jamaican Landrace',
      thc: '20-25%',
      terpenes: ['Terpinoleno', 'Mirceno', 'Pineno'],
      aromas: ['Limón', 'Terroso', 'Especiado', 'Herbal'],
      flavors: ['Cítricos', 'Hierbas', 'Especiado', 'Terroso'],
      positiveEffects: ['Energía', 'Creatividad', 'Concentración', 'Euforia'],
      negativeEffects: ['Boca seca', 'Ansiedad', 'Paranoia'],
      medicalUses: ['Depresión', 'Fatiga', 'Estrés', 'Falta de apetito'],
      description: 'Amnesia es una sativa clásica europea, reconocida por sus efectos energizantes y creativos. Perfecta para el día y actividades creativas.',
      image: amnesiaImg
    },
    {
      id: 'superboof',
      name: 'Super Boof',
      emoji: '💨',
      type: 'Indica dominante (70% indica / 30% sativa)',
      genetics: 'Black Cherry Punch x Tropicana Cookies',
      thc: '25-30%',
      terpenes: ['Mirceno', 'Cariofileno', 'Limoneno'],
      aromas: ['Afrutado', 'Tropical', 'Diésel', 'Terroso'],
      flavors: ['Cereza', 'Tropical', 'Gaseoso', 'Dulce'],
      positiveEffects: ['Relajación intensa', 'Euforia', 'Alivio corporal', 'Felicidad'],
      negativeEffects: ['Fuerte somnolencia', 'Boca seca', 'Efecto sofá'],
      medicalUses: ['Insomnio severo', 'Dolor crónico', 'Estrés intenso', 'Espasmos musculares'],
      description: 'Super Boof es una indica poderosa perfecta para el final del día. Sus efectos relajantes intensos la convierten en una opción ideal para la relajación profunda.',
      note: 'Advertencia: variedad muy potente, se recomienda dosis moderada.',
      image: superBoofImg
    },
    {
      id: 'mimosa',
      name: 'Mimosa',
      emoji: '🥂',
      type: 'Sativa dominante (70% sativa / 30% indica)',
      genetics: 'Clementine x Purple Punch',
      thc: '19-27%',
      terpenes: ['Beta-Pineno', 'Beta-Cariofileno', 'Linalool'],
      aromas: ['Cítricos', 'Tropical', 'Floral', 'Dulce'],
      flavors: ['Naranja', 'Frutas tropicales', 'Floral', 'Ligeramente especiado'],
      positiveEffects: ['Energía', 'Felicidad', 'Creatividad', 'Socialización'],
      negativeEffects: ['Boca seca', 'Ansiedad leve', 'Agitación'],
      medicalUses: ['Depresión', 'Fatiga', 'Estrés', 'Trastornos de atención'],
      description: 'Mimosa es perfecta para comenzar el día con energía y buen humor. Su sabor cítrico refrescante acompaña efectos estimulantes.',
      image: mimosaImg
    },
    {
      id: 'mac',
      name: 'MAC (Miracle Alien Cookies)',
      emoji: '👽',
      type: 'Híbrido equilibrado (50% indica / 50% sativa)',
      genetics: 'Alien Cookies x (Colombian x Starfighter)',
      thc: '20-23%',
      terpenes: ['Limoneno', 'Cariofileno', 'Linalool'],
      aromas: ['Limón', 'Especiado', 'Herbal', 'Diésel'],
      flavors: ['Cítricos', 'Naranja', 'Vainilla', 'Especiado'],
      positiveEffects: ['Equilibrio perfecto', 'Creatividad', 'Concentración', 'Relajación'],
      negativeEffects: ['Boca seca', 'Ojos secos'],
      medicalUses: ['Estrés', 'Ansiedad', 'Dolor moderado', 'Fatiga'],
      description: 'MAC ofrece un equilibrio perfecto entre relajación y estimulación mental. Una variedad versátil apreciada por su consistencia y calidad.',
      image: macImg
    },
    {
      id: 'cherryrope',
      name: 'Cherry Rope',
      emoji: '🍒',
      type: 'Indica dominante (60% indica / 40% sativa)',
      genetics: 'Cherry Pie x Rope (Rare Dankness)',
      thc: '18-24%',
      terpenes: ['Mirceno', 'Pineno', 'Cariofileno'],
      aromas: ['Cereza', 'Dulce', 'Terroso', 'Pino'],
      flavors: ['Cereza dulce', 'Frutos rojos', 'Terroso', 'Ligeramente especiado'],
      positiveEffects: ['Relajación', 'Euforia suave', 'Creatividad', 'Alivio corporal'],
      negativeEffects: ['Boca seca', 'Somnolencia leve'],
      medicalUses: ['Dolor', 'Estrés', 'Insomnio leve', 'Inflamación'],
      description: 'Cherry Rope combina la dulzura afrutada de Cherry Pie con la robustez de Rope. Una indica relajante con un perfil aromático delicioso.',
      image: cherryRopeImg
    },
    {
      id: 'labomba',
      name: 'La Bomba',
      emoji: '💣',
      type: 'Indica dominante (80% indica / 20% sativa)',
      genetics: 'THC Bomb x Big Bomb',
      thc: '20-25%',
      terpenes: ['Mirceno', 'Cariofileno', 'Limoneno'],
      aromas: ['Terroso', 'Especiado', 'Dulce', 'Diésel'],
      flavors: ['Especiado', 'Terroso', 'Dulce', 'Ligeramente cítrico'],
      positiveEffects: ['Relajación profunda', 'Euforia', 'Alivio corporal', 'Tranquilidad'],
      negativeEffects: ['Fuerte somnolencia', 'Boca seca', 'Efecto sofá'],
      medicalUses: ['Insomnio', 'Dolor crónico', 'Espasmos', 'Estrés severo'],
      description: 'La Bomba es una indica poderosa que justifica su nombre explosivo. Perfecta para una relajación profunda y sueño reparador.',
      note: 'Variedad muy potente - ideal solo para la noche.',
      image: laBombaImg
    },
    {
      id: 'ogkush',
      name: 'OG Kush',
      emoji: '👑',
      type: 'Híbrido indica dominante (75% indica / 25% sativa)',
      genetics: 'Chemdawg x Lemon Thai x Pakistani Kush',
      thc: '20-26%',
      terpenes: ['Mirceno', 'Limoneno', 'Cariofileno'],
      aromas: ['Diésel', 'Limón', 'Pino', 'Terroso'],
      flavors: ['Diésel', 'Limón', 'Especiado', 'Terroso'],
      positiveEffects: ['Relajación', 'Euforia', 'Felicidad'],
      negativeEffects: ['Boca seca', 'Paranoia a dosis altas'],
      medicalUses: ['Estrés', 'Dolor', 'Insomnio', 'Ansiedad'],
      description: 'OG Kush es una variedad clásica de los años 90, originaria de California. Es conocida por su aroma distintivo de diésel y limón, así como por su efecto relajante pero claro. Es el origen de muchas cepas modernas.',
      note: 'Una de las variedades más influyentes en la historia del cannabis.',
      image: ogKushImg
    }
  ]
};

interface StrainMenuProps {
  currentLang: string;
}

const translations = {
  en: {
    title: 'Our Premium Strains Collection',
    subtitle: 'Discover our carefully curated selection of premium cannabis varieties',
    type: 'Type',
    genetics: 'Genetics',
    thc: 'THC Level',
    terpenes: 'Dominant Terpenes',
    aromas: 'Aromas',
    flavors: 'Flavors',
    positiveEffects: 'Positive Effects',
    negativeEffects: 'Possible Side Effects',
    medicalUses: 'Medical Uses',
    description: 'Description',
    note: 'Special Note',
    close: 'Close',
    viewDetails: 'View Details'
  },
  fr: {
    title: 'Notre Collection de Variétés Premium',
    subtitle: 'Découvrez notre sélection soigneusement choisie de variétés de cannabis premium',
    type: 'Type',
    genetics: 'Génétique',
    thc: 'Taux de THC',
    terpenes: 'Terpènes Dominants',
    aromas: 'Arômes',
    flavors: 'Saveurs',
    positiveEffects: 'Effets Positifs',
    negativeEffects: 'Effets Secondaires Possibles',
    medicalUses: 'Usages Médicaux',
    description: 'Description',
    note: 'Note Spéciale',
    close: 'Fermer',
    viewDetails: 'Voir Détails'
  },
  es: {
    title: 'Nuestra Colección de Variedades Premium',
    subtitle: 'Descubre nuestra selección cuidadosamente curada de variedades de cannabis premium',
    type: 'Tipo',
    genetics: 'Genética',
    thc: 'Nivel de THC',
    terpenes: 'Terpenos Dominantes',
    aromas: 'Aromas',
    flavors: 'Sabores',
    positiveEffects: 'Efectos Positivos',
    negativeEffects: 'Posibles Efectos Secundarios',
    medicalUses: 'Usos Médicos',
    description: 'Descripción',
    note: 'Nota Especial',
    close: 'Cerrar',
    viewDetails: 'Ver Detalles'
  }
};

const getEffectIcon = (effect: string, language: string) => {
  const effectLower = effect.toLowerCase();
  const effectTranslations = {
    // Positive effects
    'euphoria': Cannabis, 'euphorie': Cannabis, 'euforia': Cannabis,
    'creativity': Sparkles, 'créativité': Sparkles, 'creatividad': Sparkles,
    'energy': Zap, 'énergie': Zap, 'energía': Zap,
    'relaxation': Heart, 'relajación': Heart,
    'focus': Brain, 'concentration': Brain, 'concentración': Brain,
    'happiness': Heart, 'bonheur': Heart, 'felicidad': Heart,
    'socialization': Heart, 'socialisation': Heart, 'socialización': Heart,
    
    // Medical uses
    'sleep': Moon, 'sommeil': Moon, 'sueño': Moon,
    'insomnia': Moon, 'insomnie': Moon, 'insomnio': Moon,
    'pain': Heart, 'douleur': Heart, 'dolor': Heart,
    'stress': Brain, 'estrés': Brain,
    'anxiety': Brain, 'anxiété': Brain, 'ansiedad': Brain,
    'depression': Brain, 'dépression': Brain, 'depresión': Brain
  };

  // Check for matches in effect translations
  for (const [key, icon] of Object.entries(effectTranslations)) {
    if (effectLower.includes(key)) {
      return icon;
    }
  }
  
  return Cannabis; // Default icon
};

const StrainMenu = ({ currentLang }: StrainMenuProps) => {
  const [selectedStrain, setSelectedStrain] = useState<Strain | null>(null);
  
  const texts = translations[currentLang as keyof typeof translations];
  const strains = strainsData[currentLang as keyof typeof strainsData] || strainsData.fr;

  return (
    <section id="menu" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-6xl font-bold text-gradient-hero mb-4 font-playfair">
            {texts?.title}
          </h2>
          <p className="text-xl text-gradient-purple font-medium mb-6">
            {texts?.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {strains.map((strain, index) => (
            <Card key={strain.id} className="card-premium group hover:scale-105 transition-all duration-300 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardHeader className="p-0">
                <div className="relative h-48 overflow-hidden rounded-t-xl">
                  <img
                    src={strain.image}
                    alt={strain.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-gradient-hero text-white border-0 text-sm font-bold">
                      {strain.thc}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-2xl font-bold text-white font-playfair flex items-center gap-2">
                      <span className="text-3xl">{strain.emoji}</span>
                      {strain.name}
                    </h3>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {strain.type}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {strain.positiveEffects.slice(0, 3).map((effect, idx) => {
                    const EffectIcon = getEffectIcon(effect, currentLang);
                    return (
                      <Badge key={idx} variant="secondary" className="text-xs flex items-center gap-1">
                        <EffectIcon className="w-3 h-3" />
                        {effect}
                      </Badge>
                    );
                  })}
                </div>
                <Button 
                  onClick={() => setSelectedStrain(strain)}
                  className="w-full bg-gradient-purple hover:bg-gradient-purple/90 text-white border-0 font-medium"
                >
                  {texts?.viewDetails}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Strain Detail Modal */}
        {selectedStrain && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-background rounded-3xl max-w-4xl max-h-[90vh] overflow-y-auto w-full animate-slide-up">
              <div className="relative">
                <img
                  src={selectedStrain.image}
                  alt={selectedStrain.name}
                  className="w-full h-64 md:h-80 object-cover rounded-t-3xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-t-3xl" />
                <div className="absolute top-6 right-6">
                  <Button
                    onClick={() => setSelectedStrain(null)}
                    size="icon"
                    className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-0"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h2 className="text-4xl md:text-5xl font-bold text-white font-playfair flex items-center gap-3 mb-2">
                    <span className="text-5xl">{selectedStrain.emoji}</span>
                    {selectedStrain.name}
                  </h2>
                  <Badge className="bg-gradient-hero text-white border-0 text-lg font-bold px-4 py-1">
                    {selectedStrain.thc}
                  </Badge>
                </div>
              </div>

              <div className="p-8 space-y-8">
                {/* Type and Genetics */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="card-glass p-6">
                    <h3 className="text-xl font-semibold text-gradient-purple mb-3 flex items-center gap-2">
                      <Cannabis className="w-5 h-5" />
                      {texts?.type}
                    </h3>
                    <p className="text-foreground font-medium">{selectedStrain.type}</p>
                  </div>
                  <div className="card-glass p-6">
                    <h3 className="text-xl font-semibold text-gradient-green mb-3 flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      {texts?.genetics}
                    </h3>
                    <p className="text-foreground font-medium">{selectedStrain.genetics}</p>
                  </div>
                </div>

                {/* Terpenes */}
                <div className="card-glass p-6">
                  <h3 className="text-xl font-semibold text-gradient-hero mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    {texts?.terpenes}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedStrain.terpenes.map((terpene, idx) => (
                      <Badge key={idx} className="bg-gradient-hero text-white border-0">
                        {terpene}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Aromas and Flavors */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="card-glass p-6">
                    <h3 className="text-xl font-semibold text-gradient-purple mb-4 flex items-center gap-2">
                      <Heart className="w-5 h-5" />
                      {texts?.aromas}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedStrain.aromas.map((aroma, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {aroma}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="card-glass p-6">
                    <h3 className="text-xl font-semibold text-gradient-green mb-4 flex items-center gap-2">
                      <Heart className="w-5 h-5" />
                      {texts?.flavors}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedStrain.flavors.map((flavor, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {flavor}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Effects */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="card-glass p-6">
                    <h3 className="text-xl font-semibold text-gradient-hero mb-4 flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      {texts?.positiveEffects}
                    </h3>
                    <div className="space-y-2">
                      {selectedStrain.positiveEffects.map((effect, idx) => {
                        const EffectIcon = getEffectIcon(effect, currentLang);
                        return (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <EffectIcon className="w-4 h-4 text-green-500" />
                            <span>{effect}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="card-glass p-6">
                    <h3 className="text-xl font-semibold text-gradient-purple mb-4 flex items-center gap-2">
                      <Brain className="w-5 h-5" />
                      {texts?.negativeEffects}
                    </h3>
                    <div className="space-y-2">
                      {selectedStrain.negativeEffects.map((effect, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                          <span>{effect}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Medical Uses */}
                <div className="card-glass p-6">
                  <h3 className="text-xl font-semibold text-gradient-green mb-4 flex items-center gap-2">
                    <Heart className="w-5 h-5" />
                    {texts?.medicalUses}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedStrain.medicalUses.map((use, idx) => {
                      const UseIcon = getEffectIcon(use, currentLang);
                      return (
                        <Badge key={idx} className="bg-gradient-green text-white border-0 flex items-center gap-1">
                          <UseIcon className="w-3 h-3" />
                          {use}
                        </Badge>
                      );
                    })}
                  </div>
                </div>

                <Separator className="my-6" />

                {/* Description */}
                <div className="card-glass p-6">
                  <h3 className="text-xl font-semibold text-gradient-hero mb-4 flex items-center gap-2">
                    <Cannabis className="w-5 h-5" />
                    {texts?.description}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedStrain.description}
                  </p>
                </div>

                {/* Special Note */}
                {selectedStrain.note && (
                  <div className="card-glass p-6 border-l-4 border-gradient-hero">
                    <h3 className="text-xl font-semibold text-gradient-purple mb-3 flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      {texts?.note}
                    </h3>
                    <p className="text-foreground font-medium italic">
                      {selectedStrain.note}
                    </p>
                  </div>
                )}

                <div className="text-center pt-4">
                  <Button
                    onClick={() => setSelectedStrain(null)}
                    className="bg-gradient-purple hover:bg-gradient-purple/90 text-white border-0 px-8 py-3 text-lg font-medium"
                  >
                    {texts?.close}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default StrainMenu;
