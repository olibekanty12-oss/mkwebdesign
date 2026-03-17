import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, ChevronLeft, ChevronRight, X, ShoppingBag, Utensils, Home, Palmtree, Users, GraduationCap, Settings, Palette, Calendar, Store, Stethoscope, Plane, Newspaper, CheckCircle2 } from 'lucide-react';
import { Reveal } from './Reveal';
import { COMPANY_PHONE } from '@/constants';
import { useLanguage } from '@/StudioApp';
import { Language } from '@/translations';

interface ExampleItem {
  id: string;
  title: string;
  image: string;
  description: string;
  advantages: string[];
  whatsapp: string;
  color: string;
  icon: React.ReactNode;
}

const getExamplesData = (lang: Language): ExampleItem[] => {
  const data: Record<Language, ExampleItem[]> = {
    FR: [
      {
        id: "ecommerce",
        title: "E-commerce",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/E-commerce%20.jpeg",
        description: "Vous rêvez de vendre vos produits 24h/24, 7j/7 sans limites géographiques ? Nous créons des sites e-commerce haute performance qui convertissent les visiteurs en clients fidèles. Notre solution intègre les paiements sécurisés (Mobile Money, Carte Bancaire), la gestion automatique des stocks, les notifications en temps réel et une expérience d'achat fluide sur tous les appareils. Vos clients trouveront exactement ce qu'ils cherchent, commanderont en quelques clics et vous recevrez leurs commandes instantanément. C'est plus qu'un site, c'est votre boutique digitale qui ne ferme jamais.",
        advantages: ["Paiements sécurisés et locaux intégrés", "Gestion des stocks en temps réel", "Tableau de bord analytique complet", "Optimisé pour les ventes mobiles", "Notifications automatiques des commandes", "Accessible depuis n'importe où dans le monde"],
        whatsapp: "Bonjour, je suis intéressé par une solution e-commerce complète pour ma boutique en ligne. J'aimerais discuter des fonctionnalités, des tarifs et du délai de mise en place. Pouvez-vous m'aider ?",
        color: "orange",
        icon: <ShoppingBag size={24} />
      },
      {
        id: "restaurant",
        title: "Restauration / Restaurant",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Restaurant%20.jpeg",
        description: "Imaginez vos clients parcourant votre menu magnifiquement présenté, réservant leur table en un clic, et commandant leurs plats préférés avant même d'arriver. Nous créons des sites restaurant qui séduisent par leur design, qui convertissent par leur efficacité. Intégration Google Maps pour que vos clients vous trouvent sans se perdre, galerie photos appétissante de vos plats, système de réservation automatique, commandes en ligne avec livraison, et bien sûr, votre histoire culinaire racontée avec passion. Augmentez vos réservations, réduisez les appels, et concentrez-vous sur ce que vous faites de mieux : régaler vos clients.",
        advantages: ["Localisation Google Maps intégrée", "Menu digital interactif et actualisable", "Système de réservation automatique", "Commandes en ligne et livraison", "Galerie photos professionnelle", "Avis clients et témoignages", "Notifications de nouvelles réservations"],
        whatsapp: "Bonjour, je gère un restaurant et j'aimerais créer un site professionnel avec menu en ligne, réservations et commandes. Quels sont vos services et tarifs ?",
        color: "violet",
        icon: <Utensils size={24} />
      },
      {
        id: "portfolio",
        title: "Portfolio Créatif",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Portfolio%20Creatif.jpeg",
        description: "Vous êtes designer, photographe, illustrateur ou artiste ? Votre travail est extraordinaire, mais personne ne le voit. Nous créons des portfolios qui sont des galeries d'art numériques, des vitrines de votre génie. Chaque projet brille comme il le mérite, chaque image raconte une histoire, chaque clic rapproche un client potentiel de vous. Animations fluides, navigation intuitive, système de contact direct, et une présentation qui fait dire à vos visiteurs : \"Je veux travailler avec cette personne.\" Transformez vos talents en opportunités, vos créations en contrats, votre passion en profession.",
        advantages: ["Galerie interactive et élégante", "Animations et transitions fluides", "Système de contact direct", "Responsive et mobile-first", "Intégration réseaux sociaux", "Statistiques de visite", "Présentation professionnelle"],
        whatsapp: "Bonjour, je suis artiste/designer et j'aimerais un portfolio web professionnel pour présenter mes créations. Pouvez-vous me montrer des exemples ?",
        color: "black",
        icon: <Palette size={24} />
      },
      {
        id: "evenementiel",
        title: "Site événementiel",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Site%20Evenementiel.jpeg",
        description: "Vous organisez un événement, une conférence, un festival, un concert ? Vous avez besoin que le monde le sache, que les gens achètent leurs tickets, que l'énergie monte avant même le jour J. Nous créons des sites événementiels qui créent l'anticipation, qui vendent les tickets, qui engagent votre audience. Présentation captivante de l'événement, programme détaillé, bios des speakers/artistes, galerie de photos des éditions précédentes, système de vente de tickets sécurisé, intégration réseaux sociaux, et un espace communautaire où vos participants se rencontrent avant l'événement. Maximisez votre audience, vendez plus de tickets, et créez une communauté autour de votre événement.",
        advantages: ["Vente de tickets en ligne", "Programme et calendrier détaillé", "Bios des speakers et artistes", "Galerie de photos", "Partage sur réseaux sociaux", "Espace communautaire", "Statistiques de vente"],
        whatsapp: "Bonjour, j'organise un événement et j'aimerais un site pour vendre des tickets et engager mon audience. Pouvez-vous m'aider ?",
        color: "orange",
        icon: <Calendar size={24} />
      },
      {
        id: "immobilier",
        title: "Agence immobilière",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Agence%20Immobiliere%20Pro.jpeg",
        description: "Chaque propriété a une histoire unique, et chaque acheteur cherche sa maison de rêve. Nous créons des sites immobiliers qui mettent en lumière chaque détail, qui créent l'émotion, qui transforment les visiteurs en acheteurs. Galeries photos professionnelles en haute résolution, descriptions détaillées qui vendent, localisation précise sur carte, et un système de contact qui qualifie vos leads. Vos propriétés ne sont plus des annonces, ce sont des expériences. Augmentez votre visibilité, accélérez vos ventes, impressionnez vos clients dès le premier clic.",
        advantages: ["Galeries photos haute résolution", "Localisation Google Maps précise", "Descriptions détaillées et persuasives", "Système de filtrage avancé", "Formulaires de contact qualifiés", "Tableau de bord agent", "Visibilité maximale en ligne"],
        whatsapp: "Bonjour, je suis agent immobilier et j'aimerais un site pour showcaser mes propriétés avec galeries photos et localisation. Quels sont vos services ?",
        color: "violet",
        icon: <Home size={24} />
      },
      {
        id: "tourisme",
        title: "Hôtelier et Tourisme",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Tourism%20et%20hotellerie.jpg",
        description: "Vos clients cherchent l'expérience parfaite, et vous avez exactement ce qu'il leur faut. Nous créons des sites touristiques qui vendent l'expérience, qui inspirent le voyage, qui transforment les rêves en réservations. Galeries photos magnifiques de vos chambres et installations, descriptions évocatrices qui transportent, système de réservation fluide, tarifs transparents, avis authentiques de clients satisfaits. Vos clients verront avant d'arriver, réserveront en confiance, et arriveront avec des attentes élevées que vous dépasserez.",
        advantages: ["Galeries photos professionnelles", "Descriptions détaillées des chambres", "Système de réservation sécurisé", "Gestion des tarifs et promotions", "Avis et témoignages clients", "Localisation et attractions locales", "Responsive et optimisé mobile"],
        whatsapp: "Bonjour, je gère un hôtel/gîte et j'aimerais un site avec système de réservation en ligne. Comment pouvez-vous augmenter nos réservations ?",
        color: "black",
        icon: <Palmtree size={24} />
      },
      {
        id: "association",
        title: "Association et Organisation",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Associations%20et%20Organisations%20.jpg",
        description: "Votre association fait du bien, mais le monde ne le sait pas encore. Nous créons des sites qui racontent votre histoire, qui inspirent, qui mobilisent. Un espace où vos membres se sentent impliqués, où les nouveaux venus trouvent facilement comment vous rejoindre, où vos événements deviennent viraux. Calendrier des événements, formulaires d'adhésion, galerie de vos réalisations, actualités régulières, et un système de communication qui renforce vos liens. Amplifiez votre impact, touchez plus de cœurs, changez plus de vies.",
        advantages: ["Calendrier des événements dynamique", "Formulaires d'adhésion automatisés", "Galerie de projets et réalisations", "Blog pour partager vos actualités", "Formulaire de contact et newsletter", "Présentation claire de votre mission", "Espace membre sécurisé"],
        whatsapp: "Bonjour, je dirige une association et j'aimerais créer un site pour communiquer avec nos membres et le public. Comment pouvez-vous nous aider ?",
        color: "orange",
        icon: <Users size={24} />
      },
      {
        id: "elearning",
        title: "Plateforme e-learning",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Plate-forme%20E-learning.jpg",
        description: "Vous êtes expert dans votre domaine, vous avez formé des centaines de personnes, mais vous êtes limité par le temps et la géographie. Imaginez pouvoir former des milliers de personnes simultanément, générer des revenus passifs, et impacter le monde. Nous créons des plateformes e-learning qui transforment votre expertise en cours en ligne professionnels. Système de gestion des cours, vidéos et contenus interactifs, quiz et évaluations, certificats de complétion, système de paiement sécurisé, forum de discussion pour l'engagement.",
        advantages: ["Hébergement de vidéos", "Gestion des cours et modules", "Quiz et évaluations", "Certificats de complétion", "Système de paiement", "Forum et communauté", "Tableau de bord étudiant", "Statistiques d'engagement"],
        whatsapp: "Bonjour, je suis formateur et j'aimerais créer une plateforme e-learning pour monétiser mes cours. Comment pouvez-vous m'aider ?",
        color: "violet",
        icon: <GraduationCap size={24} />
      },
      {
        id: "automatisation",
        title: "Application et Automatisation",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/App%20et%20Automatisation%20.jpeg",
        description: "Vos équipes passent des heures sur des tâches répétitives ? Vous perdez du temps et de l'argent sur des processus manuels ? C'est fini. Nous développons des applications et des outils d'automatisation sur mesure qui libèrent votre équipe des tâches fastidieuses et les concentrent sur ce qui crée vraiment de la valeur. Gestion des stocks automatisée, facturation sans clic, synchronisation des données en temps réel, rapports générés automatiquement, workflows intelligents. Réduisez vos coûts opérationnels de 30 à 50%, éliminez les erreurs humaines, et accélérez votre croissance.",
        advantages: ["Automatisation des processus répétitifs", "Rapports et analyses en temps réel", "Synchronisation des données", "Réduction des coûts opérationnels", "Gain de temps et productivité", "Sécurité et conformité", "Scalabilité pour la croissance"],
        whatsapp: "Bonjour, mon entreprise a besoin d'automatiser ses processus. Pouvez-vous m'expliquer comment une application sur mesure pourrait nous aider ?",
        color: "black",
        icon: <Settings size={24} />
      },
      {
        id: "marketplace",
        title: "Marketplace",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Marketplace%20.jpeg",
        description: "Vous avez une vision : créer une plateforme où vendeurs et acheteurs se rencontrent, où les transactions sont sûres, où la communauté grandit. Nous transformons cette vision en réalité. Nous construisons des marketplaces robustes, sécurisées et scalables qui gèrent les paiements, les commissions, les disputes, les évaluations, et tout ce qui fait fonctionner un écosystème commercial prospère. Vos vendeurs auront les outils pour réussir, vos acheteurs trouveront ce qu'ils cherchent, et vous générerez des revenus récurrents.",
        advantages: ["Gestion multi-vendeurs", "Paiements sécurisés et commissions", "Système d'évaluation et de confiance", "Tableau de bord vendeur complet", "Moteur de recherche avancé", "Système de résolution de disputes", "Scalabilité pour la croissance"],
        whatsapp: "Bonjour, j'aimerais créer une marketplace pour connecter vendeurs et acheteurs. Pouvez-vous me présenter votre solution ?",
        color: "orange",
        icon: <Store size={24} />
      },
      {
        id: "sante",
        title: "Professionnels de santé",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Professionel%20Sante.jpg",
        description: "Vos patients vous font confiance pour leur santé, ils méritent de vous trouver facilement en ligne. Nous créons des sites pour professionnels de santé qui rassurent, qui informent, qui facilitent. Présentation claire de vos services et spécialités, horaires et localisation, système de prise de rendez-vous en ligne qui réduit vos appels, informations sur vos qualifications et expérience, conseils de santé pour éduquer vos patients, et un formulaire de contact pour les urgences.",
        advantages: ["Prise de rendez-vous en ligne", "Présentation des services", "Affichage des qualifications", "Formulaires de contact sécurisés", "Blog de conseils santé", "Localisation et horaires", "Respect de la confidentialité"],
        whatsapp: "Bonjour, je suis médecin/dentiste et j'aimerais un site professionnel avec prise de rendez-vous en ligne. Quels sont vos services ?",
        color: "violet",
        icon: <Stethoscope size={24} />
      },
      {
        id: "voyage",
        title: "Agence de voyage",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Agence%20de%20voyage%20.jpg",
        description: "Vos clients rêvent de destinations exotiques, de vacances inoubliables, d'aventures qui changeront leur vie. Nous créons des sites d'agence de voyage qui transforment ces rêves en réservations. Descriptions captivantes de vos destinations, photos inspirantes qui donnent envie de partir, itinéraires détaillés, tarifs transparents, témoignages de clients heureux, et un système de réservation qui rassure.",
        advantages: ["Galerie de destinations inspirantes", "Photos et vidéos de qualité", "Itinéraires détaillés et personnalisés", "Tarifs transparents et comparables", "Témoignages de clients", "Calendrier des départs", "Réservation et paiement sécurisés"],
        whatsapp: "Bonjour, je gère une agence de voyage et j'aimerais un site pour vendre mes forfaits. Comment pouvez-vous augmenter mes réservations ?",
        color: "black",
        icon: <Plane size={24} />
      },
      {
        id: "blog",
        title: "Blog et Webzine",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Blog_Webzine.jpeg",
        description: "Vous avez des histoires à raconter, des idées à partager, une expertise à transmettre. Mais vos articles se perdent sur les réseaux sociaux, votre message n'atteint pas les bonnes personnes. Nous créons des blogs et webzines qui deviennent des destinations, pas juste des pages. Design moderne et professionnel qui reflète votre personnalité, système de catégorisation pour que vos lecteurs trouvent facilement, newsletter automatique pour fidéliser votre audience, et SEO optimisé pour que Google vous aime.",
        advantages: ["Éditeur de contenu intuitif", "Catégorisation et tags", "Newsletter automatique", "Système de commentaires", "Responsive et mobile-first", "SEO optimisé", "Statistiques de lecture", "Partage sur réseaux sociaux"],
        whatsapp: "Bonjour, j'aimerais créer un blog/webzine professionnel pour partager mon expertise. Quels sont vos services et tarifs ?",
        color: "orange",
        icon: <Newspaper size={24} />
      }
    ],
    EN: [
      {
        id: "ecommerce",
        title: "E-commerce",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/E-commerce%20.jpeg",
        description: "Do you dream of selling your products 24/7 without geographical limits? We create high-performance e-commerce sites that convert visitors into loyal customers. Our solution integrates secure payments (Mobile Money, Bank Card), automatic stock management, real-time notifications and a smooth shopping experience on all devices. Your customers will find exactly what they're looking for, order in a few clicks and you'll receive their orders instantly. It's more than a site, it's your digital store that never closes.",
        advantages: ["Secure and local payments integrated", "Real-time stock management", "Complete analytics dashboard", "Optimized for mobile sales", "Automatic order notifications", "Accessible from anywhere in the world"],
        whatsapp: "Hello, I'm interested in a complete e-commerce solution for my online store. I'd like to discuss features, pricing and setup time. Can you help me?",
        color: "orange",
        icon: <ShoppingBag size={24} />
      },
      {
        id: "restaurant",
        title: "Restaurant / Catering",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Restaurant%20.jpeg",
        description: "Imagine your customers browsing your beautifully presented menu, booking their table in one click, and ordering their favorite dishes before even arriving. We create restaurant websites that seduce with their design and convert with their efficiency. Google Maps integration so your customers find you without getting lost, appetizing photo gallery of your dishes, automatic reservation system, online ordering with delivery, and of course, your culinary story told with passion. Increase your reservations, reduce calls, and focus on what you do best: delighting your customers.",
        advantages: ["Integrated Google Maps location", "Interactive and updatable digital menu", "Automatic reservation system", "Online ordering and delivery", "Professional photo gallery", "Customer reviews and testimonials", "New reservation notifications"],
        whatsapp: "Hello, I manage a restaurant and would like to create a professional website with online menu, reservations and orders. What are your services and prices?",
        color: "violet",
        icon: <Utensils size={24} />
      },
      {
        id: "portfolio",
        title: "Creative Portfolio",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Portfolio%20Creatif.jpeg",
        description: "Are you a designer, photographer, illustrator or artist? Your work is extraordinary, but no one sees it. We create portfolios that are digital art galleries, showcases of your genius. Each project shines as it deserves, each image tells a story, each click brings a potential client closer to you. Smooth animations, intuitive navigation, direct contact system, and a presentation that makes your visitors say: \"I want to work with this person.\" Turn your talents into opportunities, your creations into contracts, your passion into a profession.",
        advantages: ["Interactive and elegant gallery", "Smooth animations and transitions", "Direct contact system", "Responsive and mobile-first", "Social media integration", "Visit statistics", "Professional presentation"],
        whatsapp: "Hello, I'm an artist/designer and would like a professional web portfolio to showcase my work. Can you show me some examples?",
        color: "black",
        icon: <Palette size={24} />
      },
      {
        id: "evenementiel",
        title: "Event Website",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Site%20Evenementiel.jpeg",
        description: "Are you organizing an event, a conference, a festival, a concert? You need the world to know, people to buy their tickets, the energy to build before the big day. We create event websites that build anticipation, sell tickets, and engage your audience. Captivating event presentation, detailed schedule, speaker/artist bios, photo gallery from previous editions, secure ticket sales system, social media integration, and a community space where your participants meet before the event. Maximize your audience, sell more tickets, and build a community around your event.",
        advantages: ["Online ticket sales", "Detailed schedule and calendar", "Speaker and artist bios", "Photo gallery", "Social media sharing", "Community space", "Sales statistics"],
        whatsapp: "Hello, I'm organizing an event and would like a website to sell tickets and engage my audience. Can you help me?",
        color: "orange",
        icon: <Calendar size={24} />
      },
      {
        id: "immobilier",
        title: "Real Estate Agency",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Agence%20Immobiliere%20Pro.jpeg",
        description: "Every property has a unique story, and every buyer is looking for their dream home. We create real estate websites that highlight every detail, create emotion, and turn visitors into buyers. Professional high-resolution photo galleries, detailed descriptions that sell, precise map location, and a contact system that qualifies your leads. Your properties are no longer listings, they're experiences. Increase your visibility, accelerate your sales, impress your clients from the first click.",
        advantages: ["High-resolution photo galleries", "Precise Google Maps location", "Detailed and persuasive descriptions", "Advanced filtering system", "Qualified contact forms", "Agent dashboard", "Maximum online visibility"],
        whatsapp: "Hello, I'm a real estate agent and would like a website to showcase my properties with photo galleries and location. What are your services?",
        color: "violet",
        icon: <Home size={24} />
      },
      {
        id: "tourisme",
        title: "Hotel & Tourism",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Tourism%20et%20hotellerie.jpg",
        description: "Your clients are looking for the perfect experience, and you have exactly what they need. We create tourism websites that sell the experience, inspire travel, and turn dreams into bookings. Beautiful photo galleries of your rooms and facilities, evocative descriptions that transport, smooth booking system, transparent rates, authentic reviews from satisfied customers. Your clients will see before they arrive, book with confidence, and arrive with high expectations that you'll exceed.",
        advantages: ["Professional photo galleries", "Detailed room descriptions", "Secure booking system", "Rate and promotion management", "Customer reviews and testimonials", "Location and local attractions", "Responsive and mobile optimized"],
        whatsapp: "Hello, I manage a hotel/guesthouse and would like a website with an online booking system. How can you increase our bookings?",
        color: "black",
        icon: <Palmtree size={24} />
      },
      {
        id: "association",
        title: "Association & Organization",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Associations%20et%20Organisations%20.jpg",
        description: "Your association does good, but the world doesn't know it yet. We create websites that tell your story, inspire, and mobilize. A space where your members feel involved, where newcomers easily find how to join you, where your events go viral. Event calendar, membership forms, gallery of your achievements, regular news, and a communication system that strengthens your bonds. Amplify your impact, touch more hearts, change more lives.",
        advantages: ["Dynamic event calendar", "Automated membership forms", "Project and achievement gallery", "Blog to share your news", "Contact form and newsletter", "Clear presentation of your mission", "Secure member area"],
        whatsapp: "Hello, I lead an association and would like to create a website to communicate with our members and the public. How can you help us?",
        color: "orange",
        icon: <Users size={24} />
      },
      {
        id: "elearning",
        title: "E-learning Platform",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Plate-forme%20E-learning.jpg",
        description: "You're an expert in your field, you've trained hundreds of people, but you're limited by time and geography. Imagine being able to train thousands of people simultaneously, generate passive income, and impact the world. We create e-learning platforms that transform your expertise into professional online courses. Course management system, videos and interactive content, quizzes and assessments, completion certificates, secure payment system, discussion forum for engagement.",
        advantages: ["Video hosting", "Course and module management", "Quizzes and assessments", "Completion certificates", "Payment system", "Forum and community", "Student dashboard", "Engagement statistics"],
        whatsapp: "Hello, I'm a trainer and would like to create an e-learning platform to monetize my courses. How can you help me?",
        color: "violet",
        icon: <GraduationCap size={24} />
      },
      {
        id: "automatisation",
        title: "Application & Automation",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/App%20et%20Automatisation%20.jpeg",
        description: "Your teams spend hours on repetitive tasks? You're wasting time and money on manual processes? It's over. We develop custom applications and automation tools that free your team from tedious tasks and focus them on what truly creates value. Automated stock management, click-free invoicing, real-time data synchronization, automatically generated reports, intelligent workflows. Reduce your operational costs by 30 to 50%, eliminate human errors, and accelerate your growth.",
        advantages: ["Automation of repetitive processes", "Real-time reports and analytics", "Data synchronization", "Reduced operational costs", "Time savings and productivity", "Security and compliance", "Scalability for growth"],
        whatsapp: "Hello, my company needs to automate its processes. Can you explain how a custom application could help us?",
        color: "black",
        icon: <Settings size={24} />
      },
      {
        id: "marketplace",
        title: "Marketplace",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Marketplace%20.jpeg",
        description: "You have a vision: create a platform where sellers and buyers meet, where transactions are safe, where the community grows. We turn that vision into reality. We build robust, secure and scalable marketplaces that handle payments, commissions, disputes, reviews, and everything that makes a thriving commercial ecosystem work. Your sellers will have the tools to succeed, your buyers will find what they're looking for, and you'll generate recurring revenue.",
        advantages: ["Multi-vendor management", "Secure payments and commissions", "Rating and trust system", "Complete seller dashboard", "Advanced search engine", "Dispute resolution system", "Scalability for growth"],
        whatsapp: "Hello, I'd like to create a marketplace to connect sellers and buyers. Can you present your solution?",
        color: "orange",
        icon: <Store size={24} />
      },
      {
        id: "sante",
        title: "Health Professionals",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Professionel%20Sante.jpg",
        description: "Your patients trust you with their health, they deserve to find you easily online. We create websites for health professionals that reassure, inform, and facilitate. Clear presentation of your services and specialties, hours and location, online appointment booking system that reduces your calls, information about your qualifications and experience, health tips to educate your patients, and a contact form for emergencies.",
        advantages: ["Online appointment booking", "Service presentation", "Qualification display", "Secure contact forms", "Health tips blog", "Location and hours", "Privacy compliance"],
        whatsapp: "Hello, I'm a doctor/dentist and would like a professional website with online appointment booking. What are your services?",
        color: "violet",
        icon: <Stethoscope size={24} />
      },
      {
        id: "voyage",
        title: "Travel Agency",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Agence%20de%20voyage%20.jpg",
        description: "Your clients dream of exotic destinations, unforgettable vacations, life-changing adventures. We create travel agency websites that turn those dreams into bookings. Captivating destination descriptions, inspiring photos that make you want to leave, detailed itineraries, transparent rates, testimonials from happy customers, and a booking system that reassures.",
        advantages: ["Inspiring destination gallery", "Quality photos and videos", "Detailed and personalized itineraries", "Transparent and comparable rates", "Customer testimonials", "Departure calendar", "Secure booking and payment"],
        whatsapp: "Hello, I manage a travel agency and would like a website to sell my packages. How can you increase my bookings?",
        color: "black",
        icon: <Plane size={24} />
      },
      {
        id: "blog",
        title: "Blog & Webzine",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Blog_Webzine.jpeg",
        description: "You have stories to tell, ideas to share, expertise to pass on. But your articles get lost on social media, your message doesn't reach the right people. We create blogs and webzines that become destinations, not just pages. Modern and professional design that reflects your personality, categorization system so your readers find easily, automatic newsletter to retain your audience, and optimized SEO so Google loves you.",
        advantages: ["Intuitive content editor", "Categorization and tags", "Automatic newsletter", "Comment system", "Responsive and mobile-first", "Optimized SEO", "Reading statistics", "Social media sharing"],
        whatsapp: "Hello, I'd like to create a professional blog/webzine to share my expertise. What are your services and prices?",
        color: "orange",
        icon: <Newspaper size={24} />
      }
    ],
    ES: [
      {
        id: "ecommerce",
        title: "E-commerce",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/E-commerce%20.jpeg",
        description: "¿Sueña con vender sus productos las 24 horas del día, los 7 días de la semana sin límites geográficos? Creamos sitios e-commerce de alto rendimiento que convierten visitantes en clientes fieles. Nuestra solución integra pagos seguros (Mobile Money, Tarjeta Bancaria), gestión automática de stocks, notificaciones en tiempo real y una experiencia de compra fluida en todos los dispositivos. Sus clientes encontrarán exactamente lo que buscan, pedirán en pocos clics y usted recibirá sus pedidos instantáneamente. Es más que un sitio, es su tienda digital que nunca cierra.",
        advantages: ["Pagos seguros y locales integrados", "Gestión de stocks en tiempo real", "Panel de control analítico completo", "Optimizado para ventas móviles", "Notificaciones automáticas de pedidos", "Accesible desde cualquier parte del mundo"],
        whatsapp: "Hola, estoy interesado en una solución e-commerce completa para mi tienda en línea. Me gustaría hablar sobre las funcionalidades, los precios y el plazo de implementación. ¿Pueden ayudarme?",
        color: "orange",
        icon: <ShoppingBag size={24} />
      },
      {
        id: "restaurant",
        title: "Restauración / Restaurante",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Restaurant%20.jpeg",
        description: "Imagine a sus clientes recorriendo su menú bellamente presentado, reservando su mesa en un clic, y pidiendo sus platos favoritos antes incluso de llegar. Creamos sitios de restaurante que seducen por su diseño y convierten por su eficiencia. Integración de Google Maps para que sus clientes le encuentren sin perderse, galería de fotos apetitosa de sus platos, sistema de reservas automático, pedidos en línea con entrega, y por supuesto, su historia culinaria contada con pasión. Aumente sus reservas, reduzca las llamadas, y concéntrese en lo que mejor sabe hacer: deleitar a sus clientes.",
        advantages: ["Ubicación Google Maps integrada", "Menú digital interactivo y actualizable", "Sistema de reservas automático", "Pedidos en línea y entrega", "Galería de fotos profesional", "Opiniones y testimonios de clientes", "Notificaciones de nuevas reservas"],
        whatsapp: "Hola, gestiono un restaurante y me gustaría crear un sitio profesional con menú en línea, reservas y pedidos. ¿Cuáles son sus servicios y tarifas?",
        color: "violet",
        icon: <Utensils size={24} />
      },
      {
        id: "portfolio",
        title: "Portfolio Creativo",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Portfolio%20Creatif.jpeg",
        description: "¿Es usted diseñador, fotógrafo, ilustrador o artista? Su trabajo es extraordinario, pero nadie lo ve. Creamos portfolios que son galerías de arte digitales, escaparates de su genio. Cada proyecto brilla como se merece, cada imagen cuenta una historia, cada clic acerca a un cliente potencial a usted. Animaciones fluidas, navegación intuitiva, sistema de contacto directo, y una presentación que hace decir a sus visitantes: \"Quiero trabajar con esta persona.\" Transforme sus talentos en oportunidades, sus creaciones en contratos, su pasión en profesión.",
        advantages: ["Galería interactiva y elegante", "Animaciones y transiciones fluidas", "Sistema de contacto directo", "Responsive y mobile-first", "Integración de redes sociales", "Estadísticas de visitas", "Presentación profesional"],
        whatsapp: "Hola, soy artista/diseñador y me gustaría un portfolio web profesional para presentar mis creaciones. ¿Pueden mostrarme ejemplos?",
        color: "black",
        icon: <Palette size={24} />
      },
      {
        id: "evenementiel",
        title: "Sitio de Eventos",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Site%20Evenementiel.jpeg",
        description: "¿Organiza un evento, una conferencia, un festival, un concierto? Necesita que el mundo lo sepa, que la gente compre sus entradas, que la energía suba antes del gran día. Creamos sitios de eventos que generan anticipación, venden entradas y enganchan a su audiencia. Presentación cautivadora del evento, programa detallado, biografías de ponentes/artistas, galería de fotos de ediciones anteriores, sistema seguro de venta de entradas, integración de redes sociales, y un espacio comunitario donde sus participantes se encuentran antes del evento. Maximice su audiencia, venda más entradas, y cree una comunidad alrededor de su evento.",
        advantages: ["Venta de entradas en línea", "Programa y calendario detallado", "Biografías de ponentes y artistas", "Galería de fotos", "Compartir en redes sociales", "Espacio comunitario", "Estadísticas de venta"],
        whatsapp: "Hola, organizo un evento y me gustaría un sitio para vender entradas y enganchar a mi audiencia. ¿Pueden ayudarme?",
        color: "orange",
        icon: <Calendar size={24} />
      },
      {
        id: "immobilier",
        title: "Agencia Inmobiliaria",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Agence%20Immobiliere%20Pro.jpeg",
        description: "Cada propiedad tiene una historia única, y cada comprador busca su casa soñada. Creamos sitios inmobiliarios que destacan cada detalle, crean emoción y transforman visitantes en compradores. Galerías de fotos profesionales en alta resolución, descripciones detalladas que venden, localización precisa en mapa, y un sistema de contacto que cualifica sus leads. Sus propiedades ya no son anuncios, son experiencias. Aumente su visibilidad, acelere sus ventas, impresione a sus clientes desde el primer clic.",
        advantages: ["Galerías de fotos en alta resolución", "Localización precisa en Google Maps", "Descripciones detalladas y persuasivas", "Sistema de filtrado avanzado", "Formularios de contacto cualificados", "Panel de control del agente", "Visibilidad máxima en línea"],
        whatsapp: "Hola, soy agente inmobiliario y me gustaría un sitio para mostrar mis propiedades con galerías de fotos y localización. ¿Cuáles son sus servicios?",
        color: "violet",
        icon: <Home size={24} />
      },
      {
        id: "tourisme",
        title: "Hotelería y Turismo",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Tourism%20et%20hotellerie.jpg",
        description: "Sus clientes buscan la experiencia perfecta, y usted tiene exactamente lo que necesitan. Creamos sitios turísticos que venden la experiencia, inspiran el viaje y transforman sueños en reservas. Galerías de fotos magníficas de sus habitaciones e instalaciones, descripciones evocadoras que transportan, sistema de reservas fluido, tarifas transparentes, opiniones auténticas de clientes satisfechos. Sus clientes verán antes de llegar, reservarán con confianza, y llegarán con expectativas altas que usted superará.",
        advantages: ["Galerías de fotos profesionales", "Descripciones detalladas de habitaciones", "Sistema de reservas seguro", "Gestión de tarifas y promociones", "Opiniones y testimonios de clientes", "Localización y atracciones locales", "Responsive y optimizado para móvil"],
        whatsapp: "Hola, gestiono un hotel/alojamiento y me gustaría un sitio con sistema de reservas en línea. ¿Cómo pueden aumentar nuestras reservas?",
        color: "black",
        icon: <Palmtree size={24} />
      },
      {
        id: "association",
        title: "Asociación y Organización",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Associations%20et%20Organisations%20.jpg",
        description: "Su asociación hace el bien, pero el mundo aún no lo sabe. Creamos sitios que cuentan su historia, inspiran y movilizan. Un espacio donde sus miembros se sienten involucrados, donde los recién llegados encuentran fácilmente cómo unirse, donde sus eventos se vuelven virales. Calendario de eventos, formularios de adhesión, galería de sus logros, noticias regulares, y un sistema de comunicación que refuerza sus vínculos. Amplifique su impacto, toque más corazones, cambie más vidas.",
        advantages: ["Calendario de eventos dinámico", "Formularios de adhesión automatizados", "Galería de proyectos y logros", "Blog para compartir sus noticias", "Formulario de contacto y newsletter", "Presentación clara de su misión", "Espacio de miembros seguro"],
        whatsapp: "Hola, dirijo una asociación y me gustaría crear un sitio para comunicarme con nuestros miembros y el público. ¿Cómo pueden ayudarnos?",
        color: "orange",
        icon: <Users size={24} />
      },
      {
        id: "elearning",
        title: "Plataforma e-learning",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Plate-forme%20E-learning.jpg",
        description: "Es usted experto en su campo, ha formado a cientos de personas, pero está limitado por el tiempo y la geografía. Imagine poder formar a miles de personas simultáneamente, generar ingresos pasivos e impactar el mundo. Creamos plataformas e-learning que transforman su experiencia en cursos en línea profesionales. Sistema de gestión de cursos, vídeos y contenidos interactivos, cuestionarios y evaluaciones, certificados de finalización, sistema de pago seguro, foro de discusión para el engagement.",
        advantages: ["Alojamiento de vídeos", "Gestión de cursos y módulos", "Cuestionarios y evaluaciones", "Certificados de finalización", "Sistema de pago", "Foro y comunidad", "Panel de control del estudiante", "Estadísticas de engagement"],
        whatsapp: "Hola, soy formador y me gustaría crear una plataforma e-learning para monetizar mis cursos. ¿Cómo pueden ayudarme?",
        color: "violet",
        icon: <GraduationCap size={24} />
      },
      {
        id: "automatisation",
        title: "Aplicación y Automatización",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/App%20et%20Automatisation%20.jpeg",
        description: "¿Sus equipos pasan horas en tareas repetitivas? ¿Pierde tiempo y dinero en procesos manuales? Se acabó. Desarrollamos aplicaciones y herramientas de automatización a medida que liberan a su equipo de tareas tediosas y los concentran en lo que realmente crea valor. Gestión de stocks automatizada, facturación sin clic, sincronización de datos en tiempo real, informes generados automáticamente, workflows inteligentes. Reduzca sus costos operativos del 30 al 50%, elimine los errores humanos y acelere su crecimiento.",
        advantages: ["Automatización de procesos repetitivos", "Informes y análisis en tiempo real", "Sincronización de datos", "Reducción de costos operativos", "Ahorro de tiempo y productividad", "Seguridad y cumplimiento", "Escalabilidad para el crecimiento"],
        whatsapp: "Hola, mi empresa necesita automatizar sus procesos. ¿Pueden explicarme cómo una aplicación a medida podría ayudarnos?",
        color: "black",
        icon: <Settings size={24} />
      },
      {
        id: "marketplace",
        title: "Marketplace",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Marketplace%20.jpeg",
        description: "Tiene una visión: crear una plataforma donde vendedores y compradores se encuentren, donde las transacciones sean seguras, donde la comunidad crezca. Nosotros convertimos esa visión en realidad. Construimos marketplaces robustos, seguros y escalables que gestionan pagos, comisiones, disputas, evaluaciones, y todo lo que hace funcionar un ecosistema comercial próspero. Sus vendedores tendrán las herramientas para triunfar, sus compradores encontrarán lo que buscan, y usted generará ingresos recurrentes.",
        advantages: ["Gestión multi-vendedor", "Pagos seguros y comisiones", "Sistema de evaluación y confianza", "Panel de control completo del vendedor", "Motor de búsqueda avanzado", "Sistema de resolución de disputas", "Escalabilidad para el crecimiento"],
        whatsapp: "Hola, me gustaría crear un marketplace para conectar vendedores y compradores. ¿Pueden presentarme su solución?",
        color: "orange",
        icon: <Store size={24} />
      },
      {
        id: "sante",
        title: "Profesionales de la Salud",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Professionel%20Sante.jpg",
        description: "Sus pacientes confían en usted para su salud, merecen encontrarle fácilmente en línea. Creamos sitios para profesionales de la salud que tranquilizan, informan y facilitan. Presentación clara de sus servicios y especialidades, horarios y ubicación, sistema de citas en línea que reduce sus llamadas, información sobre sus cualificaciones y experiencia, consejos de salud para educar a sus pacientes, y un formulario de contacto para urgencias.",
        advantages: ["Citas en línea", "Presentación de servicios", "Visualización de cualificaciones", "Formularios de contacto seguros", "Blog de consejos de salud", "Ubicación y horarios", "Respeto de la confidencialidad"],
        whatsapp: "Hola, soy médico/dentista y me gustaría un sitio profesional con citas en línea. ¿Cuáles son sus servicios?",
        color: "violet",
        icon: <Stethoscope size={24} />
      },
      {
        id: "voyage",
        title: "Agencia de Viajes",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Agence%20de%20voyage%20.jpg",
        description: "Sus clientes sueñan con destinos exóticos, vacaciones inolvidables, aventuras que cambiarán su vida. Creamos sitios de agencias de viajes que transforman esos sueños en reservas. Descripciones cautivadoras de sus destinos, fotos inspiradoras que dan ganas de partir, itinerarios detallados, tarifas transparentes, testimonios de clientes felices, y un sistema de reservas que tranquiliza.",
        advantages: ["Galería de destinos inspiradores", "Fotos y vídeos de calidad", "Itinerarios detallados y personalizados", "Tarifas transparentes y comparables", "Testimonios de clientes", "Calendario de salidas", "Reserva y pago seguros"],
        whatsapp: "Hola, gestiono una agencia de viajes y me gustaría un sitio para vender mis paquetes. ¿Cómo pueden aumentar mis reservas?",
        color: "black",
        icon: <Plane size={24} />
      },
      {
        id: "blog",
        title: "Blog y Webzine",
        image: "https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/Blog_Webzine.jpeg",
        description: "Tiene historias que contar, ideas que compartir, experiencia que transmitir. Pero sus artículos se pierden en las redes sociales, su mensaje no llega a las personas correctas. Creamos blogs y webzines que se convierten en destinos, no solo en páginas. Diseño moderno y profesional que refleja su personalidad, sistema de categorización para que sus lectores encuentren fácilmente, newsletter automática para fidelizar a su audiencia, y SEO optimizado para que Google le quiera.",
        advantages: ["Editor de contenido intuitivo", "Categorización y etiquetas", "Newsletter automática", "Sistema de comentarios", "Responsive y mobile-first", "SEO optimizado", "Estadísticas de lectura", "Compartir en redes sociales"],
        whatsapp: "Hola, me gustaría crear un blog/webzine profesional para compartir mi experiencia. ¿Cuáles son sus servicios y tarifas?",
        color: "orange",
        icon: <Newspaper size={24} />
      }
    ]
  };
  return data[lang];
};

const ExampleCard = ({ item, isCentered, onClick, viewDetailsLabel }: { item: ExampleItem; isCentered: boolean; onClick: () => void; viewDetailsLabel: string }) => {
  return (
    <div
      onClick={onClick}
      className={`flex-shrink-0 w-[240px] sm:w-[280px] md:w-[340px] group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 transition-all duration-700 cursor-pointer mx-2 ${
        isCentered
          ? 'scale-105 shadow-2xl z-10'
          : 'scale-95 opacity-50 grayscale-[0.6] blur-[1.5px]'
      }`}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className={`absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent ${isCentered ? 'opacity-40' : 'opacity-70'}`}></div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
        <div className="inline-block px-2.5 py-0.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-2">
          <h3 className="font-heading text-xs sm:text-sm font-bold uppercase tracking-tight whitespace-nowrap">{item.title}</h3>
        </div>
        <p className="text-xs text-slate-200 line-clamp-2 mb-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">{item.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-orange-400">{viewDetailsLabel}</span>
          <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors"><ChevronRight size={14} /></div>
        </div>
      </div>
    </div>
  );
};

const DetailModal = ({ item, onClose, keyAdvantagesLabel, interestedLabel }: { item: ExampleItem; onClose: () => void; keyAdvantagesLabel: string; interestedLabel: string }) => {
  if (!item) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl" onClick={onClose}></div>
      <div className="relative w-full max-w-3xl max-h-[95vh] bg-white dark:bg-slate-900 rounded-[2rem] overflow-y-auto overflow-x-hidden shadow-2xl animate-zoom-in custom-scrollbar">
        <button onClick={onClose} className="absolute top-4 right-4 z-50 p-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur rounded-full hover:bg-orange-500 hover:text-white transition-all shadow-lg"><X size={20} /></button>
        <div className="relative w-full">
          <img src={item.image} alt={item.title} className="w-full aspect-[16/9] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent"></div>
          <div className="absolute bottom-4 left-4 flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur text-orange-500">{item.icon}</div>
            <h2 className="font-heading text-xl md:text-2xl font-black text-white uppercase leading-tight bg-white/10 dark:bg-slate-900/60 backdrop-blur-md rounded-2xl px-4 py-2">{item.title}</h2>
          </div>
        </div>
        <div className="p-6 md:p-8">
          <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed mb-6 font-medium">{item.description}</p>
          <div className="space-y-3 mb-8">
            <h4 className="font-mono text-[9px] font-bold uppercase tracking-widest text-orange-500 mb-3">{keyAdvantagesLabel}</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {item.advantages.map((adv, i) => (
                <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10">
                  <CheckCircle2 size={14} className="text-orange-500 mt-0.5 flex-shrink-0" />
                  <span className="text-xs font-heading font-bold text-slate-700 dark:text-slate-200">{adv}</span>
                </div>
              ))}
            </div>
          </div>
          <a href={`https://wa.me/${COMPANY_PHONE}?text=${encodeURIComponent(item.whatsapp)}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-heading font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-orange-500/20 btn-shimmer w-full">
            <MessageCircle size={16} />{interestedLabel}
          </a>
        </div>
      </div>
    </div>
  );
};

export const Examples: React.FC = () => {
  const { language, t } = useLanguage();
  const examplesData = getExamplesData(language);
  const infiniteData = [...examplesData, ...examplesData, ...examplesData];
  const [selectedItem, setSelectedItem] = useState<ExampleItem | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(examplesData.length);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => handleNext(), 5000);
    return () => clearInterval(interval);
  }, [isPaused, currentIndex]);

  useEffect(() => {
    if (scrollRef.current) {
      const cardWidth = getCardWidth();
      scrollRef.current.scrollLeft = currentIndex * cardWidth - scrollRef.current.clientWidth / 2 + cardWidth / 2;
    }
  }, []);

  const getCardWidth = () => {
    if (!scrollRef.current) return 356;
    const cards = scrollRef.current.querySelectorAll(':scope > div > div');
    if (cards.length > 0) return cards[0].clientWidth + 16;
    return 356;
  };

  const scrollToIndex = (index: number, smooth = true) => {
    if (!scrollRef.current) return;
    const cardWidth = getCardWidth();
    const targetScroll = index * cardWidth - scrollRef.current.clientWidth / 2 + cardWidth / 2;
    if (smooth) {
      scrollRef.current.scrollTo({ left: targetScroll, behavior: 'smooth' });
    } else {
      scrollRef.current.scrollLeft = targetScroll;
    }
  };

  const handleNext = () => {
    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    scrollToIndex(nextIndex);
    if (nextIndex >= examplesData.length * 2) {
      setTimeout(() => {
        const resetIndex = examplesData.length;
        setCurrentIndex(resetIndex);
        scrollToIndex(resetIndex, false);
      }, 600);
    }
  };

  const handlePrev = () => {
    const prevIndex = currentIndex - 1;
    setCurrentIndex(prevIndex);
    scrollToIndex(prevIndex);
    if (prevIndex <= 0) {
      setTimeout(() => {
        const resetIndex = examplesData.length;
        setCurrentIndex(resetIndex);
        scrollToIndex(resetIndex, false);
      }, 600);
    }
  };

  return (
    <section id="examples" className="py-14 md:py-18 relative overflow-hidden bg-slate-50 dark:bg-slate-950">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-500/5 via-transparent to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-5 relative z-10 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <Reveal>
              <div className="inline-block bg-orange-500 text-white font-bold font-mono text-[9px] px-3.5 py-1.5 rounded-full mb-3 shadow-lg shadow-orange-500/20">{t.examples.badge}</div>
              <h2 className="font-heading text-2xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight">
                {t.examples.title1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-violet-500">{t.examples.titleHighlight}</span> {t.examples.title2}
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{t.examples.subtitle}</p>
            </Reveal>
          </div>
          <div className="flex gap-3">
            <button onClick={handlePrev} className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-white hover:bg-orange-500 hover:border-orange-500 hover:text-white transition-all shadow-xl"><ChevronLeft size={20} /></button>
            <button onClick={handleNext} className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-white hover:bg-orange-500 hover:border-orange-500 hover:text-white transition-all shadow-xl"><ChevronRight size={20} /></button>
          </div>
        </div>
      </div>
      <div className="relative">
        <div className="absolute left-1/2 -translate-x-1/2 z-20 pointer-events-none rounded-2xl border-[5px] border-orange-500 shadow-[0_0_30px_rgba(249,115,22,0.3)] w-[252px] sm:w-[294px] md:w-[357px] top-[8px] bottom-[32px]"></div>
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex overflow-x-hidden pb-8 pt-2 hide-scrollbar"
        >
          <div className="flex">
            {infiniteData.map((item, index) => (
              <ExampleCard key={index} item={item} isCentered={index === currentIndex} onClick={() => setSelectedItem(item)} viewDetailsLabel={t.examples.viewDetails} />
            ))}
          </div>
        </div>
        <div className="flex justify-center gap-2 mt-4">
          {examplesData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => { setCurrentIndex(idx + examplesData.length); scrollToIndex(idx + examplesData.length); }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                (currentIndex % examplesData.length) === idx
                  ? 'bg-slate-900 dark:bg-white scale-125'
                  : 'bg-slate-300 dark:bg-slate-600 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
      {selectedItem && <DetailModal item={selectedItem} onClose={() => setSelectedItem(null)} keyAdvantagesLabel={t.examples.keyAdvantages} interestedLabel={t.examples.interested} />}
    </section>
  );
};
