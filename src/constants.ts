import { Language } from './translations';
import { NavLink, ServiceCategory } from './types';

export const COMPANY_PHONE = "2250759185774";

export const getNavLinks = (lang: Language): NavLink[] => {
  const names = {
    FR: ['Accueil', 'À Propos', 'Services', 'Exemples', 'Contact'],
    EN: ['Home', 'About', 'Services', 'Examples', 'Contact'],
    ES: ['Inicio', 'Sobre Nosotros', 'Servicios', 'Ejemplos', 'Contact']
  };
  const hrefs = ['#home', '#about', '#services', '#examples', '#contact'];
  return names[lang].map((name, i) => ({ name, href: hrefs[i] }));
};

export const getServicesData = (lang: Language): ServiceCategory[] => {
  const data: Record<Language, ServiceCategory[]> = {
    FR: [
      {
        id: 'web-dev',
        title: 'E-Commerce & Web',
        description: 'Boutiques intelligentes avec IA et paiements locaux.',
        image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=800&auto=format&fit=crop',
        packages: [
          {
            title: 'PACK ÉTUDIANT',
            price: 'Sur Devis',
            features: ['Site Vitrine Monopage', 'Design Responsive Mobile', 'Lien WhatsApp Direct', 'Hébergement Offert (1 an)'],
            audioUrl: 'https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Pack_Etudiant.mp3',
            salesScript: "Spécialement conçu pour les jeunes entrepreneurs et étudiants, le Pack Étudiant est votre tremplin digital. Pour seulement 50 000 francs, obtenez un site vitrine professionnel et moderne, parfaitement optimisé pour mobile. Vos clients vous contacteront directement via WhatsApp intégré, et cerise sur le gâteau : l'hébergement est offert pendant un an pour lancer votre projet sans contraintes."
          },
          {
            title: 'PACK STARTER',
            price: 'Sur Devis',
            features: ['Site Vitrine & Catalogue Produits', 'Design Responsive Mobile', 'Paiements: Visa, Stripe, Wave, Orange Money, MTN', 'Localisation Google Maps intégrée'],
            audioUrl: 'https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Pack_Starter.mp3',
            salesScript: "Pour bien démarrer votre business digital, le Pack Starter est incontournable. Nous concevons un site vitrine attractif avec un catalogue complet de vos produits. Vos clients pourront payer facilement via Wave, Orange Money ou MTN. Et grâce à la localisation Google Maps intégrée, ils vous trouveront en un clin d'œil. Tout est pensé pour convertir vos visiteurs en clients."
          },
          {
            title: 'PACK BUSINESS',
            price: 'Sur Devis',
            features: ['Référencement Google (SEO)', 'Paiements: Visa, Stripe, Wave, Orange Money, MTN', 'Localisation Google Maps intégrée', 'Recherche Avancée Produits', 'Gestion Stocks & Commandes'],
            isPopular: true,
            audioUrl: 'https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Business.mp3',
            salesScript: "Boostez votre chiffre d'affaires avec le Pack Business. Nous optimisons votre référencement Google pour que vous soyez numéro un. Intégrez tous les moyens de paiement locaux pour faciliter les achats. Vos clients trouveront vos produits grâce à la recherche avancée, et vous gérerez vos stocks et commandes en temps réel. C'est la solution complète pour dominer votre marché."
          },
          {
            title: 'PACK ELITE IA',
            price: 'Sur Devis',
            features: ["IA Recommandeur d'articles", 'Voix Présentatrice IA', 'Paiements: Visa, Stripe, Wave, Orange Money, MTN', 'Localisation Google Maps intégrée'],
            audioUrl: 'https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Pack_Elite_IA.mp3',
            salesScript: "Entrez dans le futur avec le Pack Elite IA. Une Intelligence Artificielle analyse le comportement de vos clients pour leur recommander les produits parfaits. Une Voix Présentatrice virtuelle accueille vos visiteurs pour une expérience immersive sans précédent. Ajoutez les paiements mobiles et la géolocalisation, et vous obtenez la vitrine digitale la plus avancée du marché. Réservé aux visionnaires qui veulent dominer avec l'expertise business."
          }
        ]
      },
      {
        id: 'mobile-app',
        title: 'Applications Mobiles',
        description: 'Solutions iOS et Android natives.',
        image: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=800&auto=format&fit=crop',
        packages: [
          {
            title: 'MVP STARTUP',
            price: 'Sur Devis',
            features: ['Cross-platform (Flutter/RN)', 'Fonctions essentielles', 'Publication Stores', 'Analytics'],
            audioUrl: 'https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/MVP.mp3',
            salesScript: "Lancez votre startup rapidement avec notre offre MVP. Nous développons une application compatible iPhone et Android en un temps record. Les fonctions essentielles sont intégrées dès le départ, nous publions votre app sur les stores, et vous suivez vos performances grâce à des outils d'analyse précis. Idéal pour tester votre idée et convaincre vos premiers utilisateurs."
          },
          {
            title: 'APP NATIVE PRO',
            price: 'Sur Devis',
            features: ['Performance Native 60fps', 'Mode Offline', 'Notifications Push', 'Design System Custom'],
            isPopular: true,
            audioUrl: 'https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/App_Native.mp3',
            salesScript: "Passez au niveau supérieur avec une App Native Pro. Profitez d'une fluidité absolue à 60 images par seconde pour un confort total. Le mode hors-ligne garantit une utilisation sans interruption, les notifications push gardent vos utilisateurs engagés, et un Design System sur mesure assure une identité visuelle cohérente. C'est l'application premium, créée sur mesure pour votre marque."
          },
          {
            title: 'MAINTENANCE',
            price: 'Sur Devis',
            features: ['Monitoring Bugs', 'Mises à jour Stores', 'Support Technique', 'Évolutions'],
            audioUrl: 'https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Maintenance.mp3',
            salesScript: "Garantissez la longévité de votre application. Nous mettons en place un monitoring 24/7 pour détecter et corriger les bugs avant vos utilisateurs. Les mises à jour des stores sont gérées, le support technique est réactif, et nous planifions les évolutions stratégiques de votre produit. Dormez tranquille, nous veillons sur votre app."
          }
        ]
      },
      {
        id: 'branding',
        title: 'Design & Branding',
        description: 'Identité visuelle impactante.',
        image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop',
        packages: [
          {
            title: 'IDENTITÉ VISUELLE',
            price: 'Sur Devis',
            features: ['Logo & Charte', 'Palette Couleurs', 'Typographies', 'Carte de visite'],
            audioUrl: 'https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Identite_Visuelle.mp3',
            salesScript: "Affirmez votre présence avec une Identité Visuelle forte. Nous créons un logo unique et une charte graphique complète pour votre marque. Une palette de couleurs distinctive, des typographies soigneusement choisies, et des cartes de visite élégantes qui laissent une trace mémorable. Votre marque mérite d'être reconnue au premier regard."
          },
          {
            title: 'UI/UX DESIGN',
            price: 'Sur Devis',
            features: ['Wireframes & Prototypes', 'Recherche Utilisateur', 'Maquettes HD', 'Design System'],
            isPopular: true,
            audioUrl: 'https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/design_UI.mp3',
            salesScript: "Optimisez l'expérience de vos utilisateurs. Nous commençons par des wireframes et des prototypes interactifs pour valider le concept. La recherche utilisateur guide chaque décision de design. Les maquettes HD donnent vie à votre vision, et le Design System garantit la cohérence sur toutes les plateformes. Une expérience utilisateur exceptionnelle qui fidélise et convertit, pensée pour l'avenir et la cohérence future."
          },
          {
            title: 'CONTENU SOCIAL',
            price: 'Sur Devis',
            features: ['Visuels Publicitaires', 'Motion Design', 'Templates Instagram', 'Bannières LinkedIn'],
            audioUrl: 'https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Contenue_social.mp3',
            salesScript: "Dominez les réseaux sociaux avec du contenu professionnel. Nous créons des visuels publicitaires qui convertissent vos prospects. Le Motion Design capte l'attention dans le flux. Des templates Instagram cohérents renforcent votre identité, et des bannières LinkedIn impactantes positionnent votre expertise. Chaque pixel est optimisé pour l'engagement et la conversion."
          }
        ]
      }
    ],
    EN: [
      {
        id: 'web-dev',
        title: 'E-Commerce & Web',
        description: 'Smart stores with AI and local payments.',
        image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=800&auto=format&fit=crop',
        packages: [
          { title: 'STUDENT PACK', price: 'On Quote', features: ['One-page Showcase Site', 'Mobile Responsive Design', 'Direct WhatsApp Link', 'Free Hosting (1 year)'], salesScript: 'Specially designed for young entrepreneurs and students, the Student Pack is your digital springboard. For only 50,000 francs, get a professional and modern showcase site, perfectly optimized for mobile. Your customers will contact you directly via integrated WhatsApp, and the cherry on top: hosting is free for one year to launch your project without constraints.' },
          { title: 'STARTER PACK', price: 'On Quote', features: ['Showcase Site & Product Catalog', 'Mobile Responsive Design', 'Payments: Visa, Stripe, Wave, Orange Money, MTN', 'Integrated Google Maps Location'], salesScript: 'To start your digital business right, the Starter Pack is essential. We design an attractive showcase site with a complete product catalog. Your customers can easily pay via Wave, Orange Money or MTN. And thanks to integrated Google Maps location, they will find you in the blink of an eye. Everything is designed to convert your visitors into customers.' },
          { title: 'BUSINESS PACK', price: 'On Quote', features: ['Google SEO', 'Payments: Visa, Stripe, Wave, Orange Money, MTN', 'Integrated Google Maps Location', 'Advanced Product Search', 'Stock & Order Management'], isPopular: true, salesScript: "Boost your revenue with the Business Pack. We optimize your Google SEO so you rank number one. Integrate all local payment methods to facilitate purchases. Your customers will find your products through advanced search, and you'll manage your stock and orders in real time. It's the complete solution to dominate your market." },
          { title: 'AI ELITE PACK', price: 'On Quote', features: ['AI Article Recommender', 'AI Voice Presenter', 'Payments: Visa, Stripe, Wave, Orange Money, MTN', 'Integrated Google Maps Location'], salesScript: 'Enter the future with the AI Elite Pack. An Artificial Intelligence analyzes your customers\' behavior to recommend the perfect products. A virtual Voice Presenter welcomes your visitors for an unprecedented immersive experience. Add mobile payments and geolocation, and you get the most advanced digital showcase on the market. Reserved for visionaries who want to dominate with business expertise.' }
        ]
      },
      {
        id: 'mobile-app',
        title: 'Mobile Applications',
        description: 'Native iOS and Android solutions.',
        image: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=800&auto=format&fit=crop',
        packages: [
          { title: 'STARTUP MVP', price: 'On Quote', features: ['Cross-platform (Flutter/RN)', 'Essential Features', 'Store Publication', 'Analytics'], salesScript: 'Launch your startup quickly with our MVP offer. We develop an iPhone and Android compatible app in record time. Essential features are integrated from the start, we publish your app on the stores, and you track your performance with precise analytics tools. Ideal for testing your idea and convincing your first users.' },
          { title: 'PRO NATIVE APP', price: 'On Quote', features: ['Native Performance 60fps', 'Offline Mode', 'Push Notifications', 'Custom Design System'], isPopular: true, salesScript: 'Level up with a Pro Native App. Enjoy absolute fluidity at 60 frames per second for total comfort. Offline mode guarantees uninterrupted use, push notifications keep your users engaged, and a custom Design System ensures consistent visual identity. It\'s the premium app, tailor-made for your brand.' },
          { title: 'MAINTENANCE', price: 'On Quote', features: ['Bug Monitoring', 'Store Updates', 'Technical Support', 'Evolutions'], salesScript: 'Guarantee the longevity of your application. We set up 24/7 monitoring to detect and fix bugs before your users. Store updates are managed, technical support is responsive, and we plan strategic evolutions of your product. Sleep peacefully, we watch over your app.' }
        ]
      },
      {
        id: 'branding',
        title: 'Design & Branding',
        description: 'Impactful visual identity.',
        image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop',
        packages: [
          { title: 'VISUAL IDENTITY', price: 'On Quote', features: ['Logo & Guidelines', 'Color Palette', 'Typography', 'Business Card'], salesScript: 'Assert your presence with a strong Visual Identity. We create a unique logo and complete brand guidelines for your brand. A distinctive color palette, carefully chosen typography, and elegant business cards that leave a memorable impression. Your brand deserves to be recognized at first glance.' },
          { title: 'UI/UX DESIGN', price: 'On Quote', features: ['Wireframes & Prototypes', 'User Research', 'HD Mockups', 'Design System'], isPopular: true, salesScript: 'Optimize your users\' experience. We start with wireframes and interactive prototypes to validate the concept. User research guides every design decision. HD mockups bring your vision to life, and the Design System guarantees consistency across all platforms. An exceptional user experience that retains and converts, designed for the future and future consistency.' },
          { title: 'SOCIAL CONTENT', price: 'On Quote', features: ['Ad Visuals', 'Motion Design', 'Instagram Templates', 'LinkedIn Banners'], salesScript: 'Dominate social media with professional content. We create ad visuals that convert your prospects. Motion Design captures attention in the feed. Consistent Instagram templates strengthen your identity, and impactful LinkedIn banners position your expertise. Every pixel is optimized for engagement and conversion.' }
        ]
      }
    ],
    ES: [
      {
        id: 'web-dev',
        title: 'E-Commerce y Web',
        description: 'Tiendas inteligentes con IA y pagos locales.',
        image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=800&auto=format&fit=crop',
        packages: [
          { title: 'PACK ESTUDIANTE', price: 'Bajo Cotización', features: ['Sitio Vitrina Monopágina', 'Diseño Responsivo Móvil', 'Enlace Directo WhatsApp', 'Hosting Gratis (1 año)'], salesScript: 'Especialmente diseñado para jóvenes emprendedores y estudiantes, el Pack Estudiante es su trampolín digital. Por solo 50.000 francos, obtenga un sitio vitrina profesional y moderno, perfectamente optimizado para móvil. Sus clientes le contactarán directamente a través de WhatsApp integrado, y la guinda del pastel: el hosting es gratuito durante un año para lanzar su proyecto sin restricciones.' },
          { title: 'PACK STARTER', price: 'Bajo Cotización', features: ['Sitio Vitrina y Catálogo', 'Diseño Responsivo Móvil', 'Pagos: Visa, Stripe, Wave, Orange Money, MTN', 'Ubicación Google Maps Integrada'], salesScript: 'Para iniciar bien su negocio digital, el Pack Starter es imprescindible. Diseñamos un sitio vitrina atractivo con un catálogo completo de sus productos. Sus clientes podrán pagar fácilmente a través de Wave, Orange Money o MTN. Y gracias a la ubicación integrada de Google Maps, le encontrarán en un abrir y cerrar de ojos. Todo está pensado para convertir sus visitantes en clientes.' },
          { title: 'PACK BUSINESS', price: 'Bajo Cotización', features: ['SEO en Google', 'Pagos: Visa, Stripe, Wave, Orange Money, MTN', 'Ubicación Google Maps Integrada', 'Búsqueda Avanzada', 'Gestión de Stock y Pedidos'], isPopular: true, salesScript: 'Impulse su facturación con el Pack Business. Optimizamos su SEO en Google para que sea el número uno. Integre todos los métodos de pago locales para facilitar las compras. Sus clientes encontrarán sus productos a través de la búsqueda avanzada, y usted gestionará su stock y pedidos en tiempo real. Es la solución completa para dominar su mercado.' },
          { title: 'PACK ELITE IA', price: 'Bajo Cotización', features: ['Recomendador de Artículos IA', 'Presentador de Voz IA', 'Pagos: Visa, Stripe, Wave, Orange Money, MTN', 'Ubicación Google Maps Integrada'], salesScript: 'Entre en el futuro con el Pack Elite IA. Una Inteligencia Artificial analiza el comportamiento de sus clientes para recomendarles los productos perfectos. Un Presentador de Voz virtual da la bienvenida a sus visitantes para una experiencia inmersiva sin precedentes. Añada los pagos móviles y la geolocalización, y obtendrá el escaparate digital más avanzado del mercado. Reservado para visionarios que quieren dominar con experiencia empresarial.' }
        ]
      },
      {
        id: 'mobile-app',
        title: 'Aplicaciones Móviles',
        description: 'Soluciones nativas para iOS y Android.',
        image: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=800&auto=format&fit=crop',
        packages: [
          { title: 'MVP STARTUP', price: 'Bajo Cotización', features: ['Multiplataforma (Flutter/RN)', 'Funciones Esenciales', 'Publicación en Tiendas', 'Analítica'], salesScript: 'Lance su startup rápidamente con nuestra oferta MVP. Desarrollamos una aplicación compatible con iPhone y Android en tiempo récord. Las funciones esenciales están integradas desde el principio, publicamos su app en las tiendas, y usted sigue su rendimiento gracias a herramientas de análisis precisas. Ideal para probar su idea y convencer a sus primeros usuarios.' },
          { title: 'APP NATIVA PRO', price: 'Bajo Cotización', features: ['Rendimiento Nativo 60fps', 'Modo Offline', 'Notificaciones Push', 'Sistema de Diseño Custom'], isPopular: true, salesScript: 'Suba al siguiente nivel con una App Nativa Pro. Disfrute de una fluidez absoluta a 60 imágenes por segundo para un confort total. El modo sin conexión garantiza un uso ininterrumpido, las notificaciones push mantienen a sus usuarios comprometidos, y un Sistema de Diseño a medida asegura una identidad visual coherente. Es la aplicación premium, creada a medida para su marca.' },
          { title: 'MANTENIMIENTO', price: 'Bajo Cotización', features: ['Monitoreo de Errores', 'Actualizaciones de Tiendas', 'Soporte Técnico', 'Evoluciones'], salesScript: 'Garantice la longevidad de su aplicación. Implementamos un monitoreo 24/7 para detectar y corregir errores antes que sus usuarios. Las actualizaciones de las tiendas están gestionadas, el soporte técnico es reactivo, y planificamos las evoluciones estratégicas de su producto. Duerma tranquilo, nosotros velamos por su app.' }
        ]
      },
      {
        id: 'branding',
        title: 'Diseño y Branding',
        description: 'Identidad visual impactante.',
        image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop',
        packages: [
          { title: 'IDENTIDAD VISUAL', price: 'Desde 100.000 FCFA', features: ['Logo y Guía de Estilo', 'Paleta de Colores', 'Tipografía', 'Tarjeta de Visita'], salesScript: 'Afirme su presencia con una Identidad Visual fuerte. Creamos un logo único y una guía de estilo completa para su marca. Una paleta de colores distintiva, tipografías cuidadosamente elegidas, y tarjetas de visita elegantes que dejan una huella memorable. Su marca merece ser reconocida a primera vista.' },
          { title: 'DISEÑO UI/UX', price: 'Bajo Cotización', features: ['Wireframes y Prototipos', 'Investigación de Usuario', 'Maquetas HD', 'Sistema de Diseño'], isPopular: true, salesScript: 'Optimice la experiencia de sus usuarios. Comenzamos con wireframes y prototipos interactivos para validar el concepto. La investigación de usuarios guía cada decisión de diseño. Las maquetas HD dan vida a su visión, y el Sistema de Diseño garantiza la coherencia en todas las plataformas. Una experiencia de usuario excepcional que fideliza y convierte, pensada para el futuro y la coherencia futura.' },
          { title: 'CONTENIDO SOCIAL', price: 'Bajo Cotización', features: ['Visuales Publicitarios', 'Motion Design', 'Plantillas Instagram', 'Banners LinkedIn'], salesScript: 'Domine las redes sociales con contenido profesional. Creamos visuales publicitarios que convierten a sus prospectos. El Motion Design capta la atención en el feed. Plantillas de Instagram coherentes refuerzan su identidad, y banners de LinkedIn impactantes posicionan su experiencia. Cada píxel está optimizado para el engagement y la conversión.' }
        ]
      }
    ]
  };
  return data[lang];
};
