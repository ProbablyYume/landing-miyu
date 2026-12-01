// Translation system for the site
export type Language = "fr" | "en" | "es";

export interface Translations {
  a11y: {
    kick: string;
    youtube: string;
  };
  hero: {
    title: string;
    subtitle1: string;
    subtitle2: string;
    subtitle3: string;
    ctaButton: string;
    liveTitle: string;
    liveCta: string;
    liveYouTubeCta: string;
    showLiveEmbed: string;
    closeLiveEmbed: string;
  };
  currentChallenge: {
    sectionTitle: string;
    title: string;
    subtitle: string;
    description: string;
    ctaButton: string;
    nextChallenge: string;
    nextNoHit: string;
  };
  charityStream: {
    sectionTitle: string;
    foundationTitle: string;
    foundationDescription: string;
    motto: string;
    mottoMeaning: string;
    foundationClosing: string;
    areasTitle: string;
    outreachTitle: string;
    outreachDescription: string;
    educationTitle: string;
    educationDescription: string;
    actionTitle: string;
    actionDescription: string;
    preventionTitle: string;
    preventionDescription: string;
    preventionPoints: string[];
    preventionClosing: string;
    eventTitle: string;
    eventDescription: string;
    campaignPeriodLabel: string;
    campaignPeriod: string;
    streamDateLabel: string;
    streamDate: string;
    streamTimeLabel: string;
    streamTime: string;
    streamGameLabel: string;
    streamGame: string;
    streamPlatformsLabel: string;
    streamDescription: string;
    specialActivities: string;
    goalLabel: string;
    goal: string;
    supportTitle: string;
    supportDescription: string;
    supportWays: string[];
    donationButton: string;
    crowdControlButton: string;
    twitchButton: string;
    youtubeButton: string;
    imageAlt: string;
  };
  about: {
    sectionTitle: string;
    description: string;
  };
  otherChallenges: {
    title: string;
    noHitRuns: string;
    otherChallenges: string;
    watchOnYouTube: string;
  };
  otherContent: {
    title: string;
    videoTag: string;
    playlistTag: string;
    categories: {
      noHit: string;
      challenges: string;
      reviews: string;
      guides: string;
    };
  };
  socials: {
    title: string;
  };
  shop: {
    sectionTitle: string;
    description: string;
    comingSoon: string;
    imageAlt: string;
    newsletterCta: string;
  };
  footer: {
    home: string;
    currentChallenge: string;
    charityStream: string;
    about: string;
    shop: string;
    otherContent: string;
    socials: string;
    signature: string;
    legalNotice: string;
  };
  legalNotice: {
    title: string;
    editor: {
      title: string;
      name: string;
    };
    contact: {
      title: string;
      email: string;
    };
    publisher: {
      title: string;
      name: string;
    };
    hosting: {
      title: string;
      description: string;
    };
    personalData: {
      title: string;
      description: string;
      links: string;
    };
    commercial: {
      title: string;
      description: string;
    };
    fundraising: {
      title: string;
      description: string;
      feesLink: string;
    };
  };
}

export const translations: Record<Language, Translations> = {
  fr: {
    a11y: {
      kick: "Kick",
      youtube: "YouTube",
    },
    hero: {
      title: "MiyuValkyrie",
      subtitle1: "Streamer Twitch",
      subtitle2: "Challenge-Runner",
      subtitle3: "No-Hitter",
      ctaButton: "Ma chaîne",
      liveTitle: "MiyuValkyrie est en direct",
      liveCta: "Ouvrir sur Twitch",
      liveYouTubeCta: "Voir sur YouTube",
      showLiveEmbed: "Voir le live",
      closeLiveEmbed: "Fermer le live",
    },
    currentChallenge: {
      sectionTitle: "Challenge en cours",
      title: "Elden Ring",
      subtitle: "No Hit - Level 1 - All Bosses (207) + DLC",
      description:
        "La run la plus difficile de ma vie de joueuse. Battre chaque boss possédant une barre de vie dans le jeu de base et le DLC, au niveau 1, sans subir un seul coup.",
      ctaButton: "Voir le challenge en live",
      nextChallenge:
        "Prochain Challenge : Dark Souls 2 - All Bosses (42) Level One - Club Only",
      nextNoHit: "Prochain No-Hit : Dark Souls Any% RL1",
    },
    charityStream: {
      sectionTitle: "Stream caritatif : Hope For The Day",
      foundationTitle: "Qui est Hope For The Day ?",
      foundationDescription: "Hope For The Day® (H.F.T.D.) est une organisation à but non lucratif fondée à Chicago, aux États-Unis. Elle encourage les conversations autour de la prévention proactive du suicide et de l'éducation en santé mentale. Sa mission est de briser le silence lié à la stigmatisation, de faire connaître les ressources disponibles et de donner à chacun des outils pour repérer les signes d'alerte et intervenir tôt.",
      motto: "IT'S OK NOT TO BE OK®",
      mottoMeaning: "C'est OK de ne pas aller bien.",
      foundationClosing: "Parler de santé mentale ne devrait pas être tabou. Il n'est pas nécessaire d'attendre qu'une personne traverse une crise pour engager la conversation.",
      areasTitle: "Les actions de Hope For The Day",
      outreachTitle: "Outreach — Sensibilisation",
      outreachDescription: "L'organisation rend visibles les informations et les ressources en santé mentale, et fait vivre ces conversations dans des communautés et des lieux variés.",
      educationTitle: "Education — Éducation",
      educationDescription: "Ses programmes aident à reconnaître tôt les difficultés liées à la santé mentale, à comprendre la stigmatisation et à soutenir les autres. Ils s'appuient sur des expériences vécues et sur les conseils d'un comité clinique.",
      actionTitle: "Action — Engagement",
      actionDescription: "Hope For The Day encourage les personnes et les communautés à créer des environnements où parler de santé mentale est plus simple, accessible et sans préjugés.",
      preventionTitle: "Que signifie la prévention proactive du suicide ?",
      preventionDescription: "C'est parler de santé mentale avant qu'une situation ne devienne une crise. Le silence et la stigmatisation peuvent empêcher une personne d'exprimer ce qu'elle vit ou de demander du soutien. C'est pourquoi il est important de :",
      preventionPoints: ["Parler ouvertement de santé mentale.", "Écouter sans juger.", "Repérer quand une personne pourrait avoir besoin de soutien.", "Partager des ressources et des informations.", "Créer des espaces où chacun peut s'exprimer sans craindre la stigmatisation."],
      preventionClosing: "Demander de l'aide n'est pas une faiblesse, et une écoute attentive peut faire la différence.",
      eventTitle: "Race to Hope 2026 — Ma participation",
      eventDescription: "J'ai rejoint Race to Hope 2026, une campagne caritative menée avec la communauté du speedrun pour soutenir Hope For The Day. (Je suis la seule à faire des No-Hit 😅)",
      campaignPeriodLabel: "Période de la campagne",
      campaignPeriod: "Du 23 novembre au 7 décembre 2026",
      streamDateLabel: "Stream caritatif",
      streamDate: "2 décembre 2026",
      streamTimeLabel: "Horaire",
      streamTime: "19 h 30 – 00 h 30 (heure de Colombie)",
      streamGameLabel: "Jeu",
      streamGame: "Elden Ring Any% No-Hit",
      streamPlatformsLabel: "Plateformes",
      streamDescription: "Pendant le stream, j'utiliserai Crowd Control, un logiciel qui permettra à la communauté d'influencer ma partie grâce à différents effets déclenchés par les interactions et les dons.",
      specialActivities: "Des objectifs spéciaux et des giveaways viendront remercier toutes les personnes qui participeront.",
      goalLabel: "Objectif initial de collecte",
      goal: "300 USD",
      supportTitle: "Comment participer ?",
      supportDescription: "Chaque contribution aide à financer les programmes d'éducation en santé mentale, de prévention proactive du suicide et de diffusion des ressources de Hope For The Day. Vous pouvez :",
      supportWays: ["Faire un don sur Tiltify, depuis le panneau de ma chaîne ou avec la commande !donacion.", "Participer aux interactions Crowd Control pendant le stream.", "Partager la campagne autour de vous.", "Être présent·e pendant le direct.", "Aider à faire connaître l'importance de parler de santé mentale."],
      donationButton: "Faire un don sur Tiltify",
      crowdControlButton: "Découvrir Crowd Control",
      twitchButton: "Suivre sur Twitch",
      youtubeButton: "Suivre sur YouTube",
      imageAlt: "Visuel du stream caritatif Hope For The Day — cliquer pour faire un don",
    },
    about: {
      sectionTitle: "Qui suis-je",
      description:
        "Salut ! 😊 Je suis Miyu, une streameuse de Colombie.\n\nMon contenu est axé sur les défis et les No-Hit. J'adore aussi compléter les jeux à 100% et obtenir leur platine.\n\nJ'ai toujours cru que les jeux vidéo sont plus que du divertissement. Ce sont des histoires, des défis et des refuges qui nous apprennent à résister, à nous relever et à avancer.\n\nCette chaîne est née comme un point de rencontre, un endroit où nous pouvons apprendre, partager des défis et grandir ensemble. Ici, chaque réussite est un effort partagé, et chaque chute, une opportunité de se relever plus fort.",
    },
    otherChallenges: {
      title: "Mes autres challenges",
      noHitRuns: "No-hit runs",
      otherChallenges: "Autres challenges",
      watchOnYouTube: "Voir sur YouTube →",
    },
    otherContent: {
      title: "Mes autres contenus",
      videoTag: "Vidéo",
      playlistTag: "Playlist",
      categories: {
        noHit: "No-Hit",
        challenges: "Challenges",
        reviews: "Avis",
        guides: "Guides",
      },
    },
    socials: {
      title: "Mes réseaux",
    },
    shop: {
      sectionTitle: "Boutique",
      description:
        "La marque MiyuValkyrie est en préparation !\n\nDécouvrez bientôt des designs exclusifs sur des vêtements, des mugs et d'autres produits de merchandising.\n\nEnvoi international disponible.",
      comingSoon: "Bientôt disponible",
      imageAlt: "Aperçu de la boutique — bientôt disponible",
      newsletterCta: "Rejoins la newsletter sur MiyuValkyrie.store",
    },
    footer: {
      home: "Accueil",
      currentChallenge: "Challenge en cours",
      charityStream: "Stream caritatif",
      about: "Qui suis-je",
      shop: "Boutique",
      otherContent: "Mes autres contenus",
      socials: "Mes réseaux",
      signature: "ProbablyYume© de France avec ❤️",
      legalNotice: "Mentions légales",
    },
    legalNotice: {
      title: "Mentions légales",
      editor: {
        title: "Éditeurs du site",
        name: "MiyuValkyrie (propriétaire) / ProbablyYume (développeur)",
      },
      contact: {
        title: "Contact",
        email: "miyuvalkyrie@gmail.com",
      },
      publisher: {
        title: "Responsable de la publication",
        name: "MiyuValkyrie",
      },
      hosting: {
        title: "Hébergement",
        description:
          "Le site est hébergé par GitHub Pages, service fourni par GitHub, Inc. (États-Unis).",
      },
      personalData: {
        title: "Données personnelles",
        description:
          "Ce site ne collecte, ne stocke et ne traite aucune donnée personnelle. Aucun cookie, aucun outil de suivi, aucune publicité n'est utilisé.",
        links:
          "Les liens présents sur le site redirigent vers des plateformes tierces (Twitch, YouTube, réseaux sociaux) disposant de leurs propres politiques de confidentialité.",
      },
      commercial: {
        title: "Activité commerciale",
        description:
          "Le site n'a aucune vocation commerciale. Aucun produit ou service n'est vendu, directement ou indirectement.",
      },
      fundraising: {
        title: "Dons et collecte caritative",
        description:
          "Les dons effectués via les liens Tiltify de ce site pour la campagne Race to Hope 2026 sont destinés à Hope For The Day et acheminés par Tiltify directement vers le compte de paiement de l'association. Ils ne transitent pas par ce site : l'éditeur et la responsable de publication ne reçoivent ni ne conservent aucune part des dons. Le montant net reçu par l'association peut toutefois être inférieur au montant donné si des frais de traitement du paiement ou de plateforme s'appliquent, selon les modalités de Tiltify et du prestataire de paiement. Les frais et les options de prise en charge éventuelles sont indiqués dans le parcours de don.",
        feesLink: "Consulter les frais et modalités sur Tiltify",
      },
    },
  },
  en: {
    a11y: {
      kick: "Kick",
      youtube: "YouTube",
    },
    hero: {
      title: "MiyuValkyrie",
      subtitle1: "Twitch Streamer",
      subtitle2: "Challenge-Runner",
      subtitle3: "No-Hitter",
      ctaButton: "My channel",
      liveTitle: "MiyuValkyrie is live",
      liveCta: "Open on Twitch",
      liveYouTubeCta: "Watch on YouTube",
      showLiveEmbed: "Watch live",
      closeLiveEmbed: "Close live stream",
    },
    currentChallenge: {
      sectionTitle: "Current Challenge",
      title: "Elden Ring",
      subtitle: "No Hit - Level 1 - All Bosses (207) + DLC",
      description:
        "The most difficult run of my gaming life. Defeating every boss with a health bar in the base game and DLC, at level 1, without taking a single hit.",
      ctaButton: "Watch the challenge live",
      nextChallenge:
        "Next Challenge: Dark Souls 2 - All Bosses (42) Level One - Club Only",
      nextNoHit: "Next No-Hit: Dark Souls Any% RL1",
    },
    charityStream: {
      sectionTitle: "Charity Stream: Hope For The Day",
      foundationTitle: "Who is Hope For The Day?",
      foundationDescription: "Hope For The Day® (H.F.T.D.) is a nonprofit organization founded in Chicago, USA. It promotes conversations about proactive suicide prevention and mental health education. Its mission is to break the silence surrounding mental health stigma, make available resources easier to find, and give people tools to recognize warning signs and step in early.",
      motto: "IT'S OK NOT TO BE OK®",
      mottoMeaning: "",
      foundationClosing: "Talking about mental health should not be taboo. We do not have to wait for someone to reach a crisis before starting a conversation.",
      areasTitle: "What Hope For The Day does",
      outreachTitle: "Outreach",
      outreachDescription: "The organization raises awareness of mental health information and resources, bringing these conversations into different communities and spaces.",
      educationTitle: "Education",
      educationDescription: "Its educational programs help people recognize mental health challenges early, understand stigma, and learn how to support others. They are informed by lived experience and guided by a clinical advisory board.",
      actionTitle: "Action",
      actionDescription: "Hope For The Day encourages people and communities to create environments where talking about mental health is easier, more accessible, and free from judgment.",
      preventionTitle: "What does proactive suicide prevention mean?",
      preventionDescription: "It means talking about mental health before a situation becomes a crisis. Silence and stigma can make it harder for people to share what they are experiencing or seek support. That is why it is important to:",
      preventionPoints: ["Talk openly about mental health.", "Listen without judgment.", "Recognize when someone may need support.", "Share resources and information.", "Create spaces where people can speak without fear of stigma."],
      preventionClosing: "Asking for help is not a weakness, and listening can make a difference.",
      eventTitle: "Race to Hope 2026 — My participation",
      eventDescription: "I joined Race to Hope 2026, a charity campaign in collaboration with the speedrunning community to support Hope For The Day. (I'm the only one doing No-Hits 😅)",
      campaignPeriodLabel: "Campaign period",
      campaignPeriod: "November 23 – December 7, 2026",
      streamDateLabel: "Charity stream",
      streamDate: "December 2, 2026",
      streamTimeLabel: "Time",
      streamTime: "7:30 PM – 12:30 AM (Colombia time)",
      streamGameLabel: "Game",
      streamGame: "Elden Ring Any% No-Hit",
      streamPlatformsLabel: "Platforms",
      streamDescription: "During the stream, I will use Crowd Control, software that lets the community influence my run with different effects triggered by interactions and donations.",
      specialActivities: "Special goals and giveaways will thank everyone who takes part.",
      goalLabel: "Initial fundraising goal",
      goal: "USD 300",
      supportTitle: "How can you take part?",
      supportDescription: "Every contribution helps fund Hope For The Day's mental health education, proactive suicide prevention, and resource distribution programs. You can:",
      supportWays: ["Donate through Tiltify, using my channel panel or the !donacion command.", "Join the Crowd Control interactions during the stream.", "Share the campaign with others.", "Join me during the live stream.", "Help raise awareness about the importance of talking about mental health."],
      donationButton: "Donate on Tiltify",
      crowdControlButton: "Explore Crowd Control",
      twitchButton: "Watch on Twitch",
      youtubeButton: "Watch on YouTube",
      imageAlt: "Hope For The Day charity stream artwork — click to donate",
    },
    about: {
      sectionTitle: "About Me",
      description:
        "Hello! 😊 I'm Miyu, a streamer from Colombia.\n\nMy content focuses on challenges and No-Hit runs. I also love completing games at 100% and getting their platinum.\n\nI've always believed that video games are more than entertainment. They are stories, challenges, and refuges that teach us to resist, get up, and move forward.\n\nThis channel was born as a meeting point, a place where we can learn, share challenges, and grow together. Here, every achievement is a shared effort, and every fall, an opportunity to get up stronger.",
    },
    otherChallenges: {
      title: "My other challenges",
      noHitRuns: "No-hit runs",
      otherChallenges: "Other challenges",
      watchOnYouTube: "Watch on YouTube →",
    },
    otherContent: {
      title: "My other content",
      videoTag: "Video",
      playlistTag: "Playlist",
      categories: {
        noHit: "No-Hit",
        challenges: "Challenges",
        reviews: "Reviews",
        guides: "Guides",
      },
    },
    socials: {
      title: "My socials",
    },
    shop: {
      sectionTitle: "Shop",
      description:
        "The MiyuValkyrie brand is in preparation!\n\nSoon discover exclusive designs on clothing, mugs, and other merchandise.\n\nInternational shipping available.",
      comingSoon: "Coming soon",
      imageAlt: "Shop preview — coming soon",
      newsletterCta: "Join the newsletter on MiyuValkyrie.store",
    },
    footer: {
      home: "Home",
      currentChallenge: "Current Challenge",
      charityStream: "Charity Stream",
      about: "About Me",
      shop: "Shop",
      otherContent: "My other content",
      socials: "Socials",
      signature: "ProbablyYume© from France with ❤️",
      legalNotice: "Legal Notice",
    },
    legalNotice: {
      title: "Legal Notice",
      editor: {
        title: "Site Editor",
        name: "MiyuValkyrie (owner) / ProbablyYume (developer)",
      },
      contact: {
        title: "Contact",
        email: "miyuvalkyrie@gmail.com",
      },
      publisher: {
        title: "Publication Manager",
        name: "MiyuValkyrie",
      },
      hosting: {
        title: "Hosting",
        description:
          "The site is hosted by GitHub Pages, a service provided by GitHub, Inc. (United States).",
      },
      personalData: {
        title: "Personal Data",
        description:
          "This site does not collect, store, or process any personal data. No cookies, no tracking tools, no advertising are used.",
        links:
          "The links on the site redirect to third-party platforms (Twitch, YouTube, social networks) with their own privacy policies.",
      },
      commercial: {
        title: "Commercial Activity",
        description:
          "The site has no commercial purpose. No products or services are sold, directly or indirectly.",
      },
      fundraising: {
        title: "Donations and charitable fundraising",
        description:
          "Donations made through the Tiltify links on this site for the Race to Hope 2026 campaign are intended for Hope For The Day and are routed by Tiltify directly to the charity's payment account. They do not pass through this website: neither the site editor nor the publisher receives or retains any part of the donations. The net amount received by the charity may be lower than the amount donated if payment-processing or platform fees apply, depending on Tiltify's and the payment provider's terms. Applicable fees and any options to cover them are shown during the donation process.",
        feesLink: "View Tiltify's fees and terms",
      },
    },
  },
  es: {
    a11y: {
      kick: "Kick",
      youtube: "YouTube",
    },
    hero: {
      title: "MiyuValkyrie",
      subtitle1: "Streamer Twitch",
      subtitle2: "Challenge-Runner",
      subtitle3: "No-Hitter",
      ctaButton: "Mi canal",
      liveTitle: "MiyuValkyrie está en directo",
      liveCta: "Abrir en Twitch",
      liveYouTubeCta: "Ver en YouTube",
      showLiveEmbed: "Ver directo",
      closeLiveEmbed: "Cerrar directo",
    },
    currentChallenge: {
      sectionTitle: "Desafío actual",
      title: "Elden Ring",
      subtitle: "No Hit - Level 1 - All Bosses (207) + DLC",
      description:
        "La run la más difícil de mi vida de jugadora. Batir cada jefe poseyendo una barra de vida en el juego base y el DLC, al nivel 1, sin sufrir un solo golpe.",
      ctaButton: "Ver el desafío en vivo",
      nextChallenge:
        "Próximo Desafío: Dark Souls 2 - All Bosses + DLC(42) Level One - Club Only",
      nextNoHit: "Próximo No-Hit: Dark Souls Any% RL1",
    },
    charityStream: {
      sectionTitle: "Stream benéfico: Hope For The Day",
      foundationTitle: "¿Quiénes son Hope For The Day?",
      foundationDescription: "Hope For The Day® (H.F.T.D.) es una organización sin fines de lucro fundada en Chicago, Estados Unidos. Promueve conversaciones sobre la prevención proactiva del suicidio y la educación en salud mental. Su misión es romper el silencio que rodea al estigma, dar visibilidad a los recursos disponibles y ofrecer herramientas para reconocer señales de alerta e intervenir a tiempo.",
      motto: "IT'S OK NOT TO BE OK®",
      mottoMeaning: "Está bien no estar bien.",
      foundationClosing: "Hablar de salud mental no debería ser un tabú. No tenemos que esperar a que alguien atraviese una crisis para iniciar una conversación.",
      areasTitle: "¿Qué hace Hope For The Day?",
      outreachTitle: "Outreach — Divulgación",
      outreachDescription: "La organización da visibilidad a la información y los recursos de salud mental, acercando estas conversaciones a distintas comunidades y espacios.",
      educationTitle: "Education — Educación",
      educationDescription: "Sus programas educativos ayudan a reconocer pronto los desafíos relacionados con la salud mental, comprender el estigma y aprender a apoyar a otras personas. Se inspiran en experiencias vividas y cuentan con el respaldo de un consejo asesor clínico.",
      actionTitle: "Action — Acción",
      actionDescription: "Hope For The Day promueve la participación de personas y comunidades para crear entornos donde hablar de salud mental sea más fácil, accesible y libre de prejuicios.",
      preventionTitle: "¿Qué significa la prevención proactiva del suicidio?",
      preventionDescription: "Significa hablar de salud mental antes de que una situación se convierta en una crisis. El silencio y el estigma pueden dificultar que alguien exprese lo que está viviendo o busque apoyo. Por eso es importante:",
      preventionPoints: ["Hablar abiertamente sobre salud mental.", "Escuchar sin juzgar.", "Reconocer cuándo alguien puede necesitar apoyo.", "Compartir recursos e información.", "Crear espacios donde las personas puedan expresarse sin miedo al estigma."],
      preventionClosing: "Pedir ayuda no es una debilidad, y escuchar también puede marcar la diferencia.",
      eventTitle: "Race to Hope 2026 — Mi participación",
      eventDescription: "Me uní a Race to Hope 2026, una campaña benéfica en colaboración con la comunidad de speedrunning para apoyar a Hope For The Day. (Soy la única que hace No-Hits 😅)",
      campaignPeriodLabel: "Periodo de la campaña",
      campaignPeriod: "Del 23 de noviembre al 7 de diciembre de 2026",
      streamDateLabel: "Stream benéfico",
      streamDate: "2 de diciembre de 2026",
      streamTimeLabel: "Horario",
      streamTime: "7:30 PM – 12:30 AM (hora de Colombia)",
      streamGameLabel: "Juego",
      streamGame: "Elden Ring Any% No-Hit",
      streamPlatformsLabel: "Plataformas",
      streamDescription: "Durante el stream utilizaré Crowd Control, un software que permitirá a la comunidad influir en mi partida con distintos efectos activados por las interacciones y las donaciones.",
      specialActivities: "También habrá objetivos especiales y giveaways para agradecer el apoyo de quienes participen.",
      goalLabel: "Meta inicial de recaudación",
      goal: "300 USD",
      supportTitle: "¿Cómo puedes participar?",
      supportDescription: "Cada contribución ayuda a financiar los programas de educación en salud mental, prevención proactiva del suicidio y distribución de recursos de Hope For The Day. Puedes:",
      supportWays: ["Donar a través de Tiltify, desde el panel de mi canal o con el comando !donacion.", "Participar en las interacciones de Crowd Control durante el stream.", "Compartir la campaña con otras personas.", "Acompañarme durante el directo.", "Ayudar a visibilizar la importancia de hablar sobre salud mental."],
      donationButton: "Donar en Tiltify",
      crowdControlButton: "Conocer Crowd Control",
      twitchButton: "Ver en Twitch",
      youtubeButton: "Ver en YouTube",
      imageAlt: "Imagen del stream benéfico Hope For The Day — pulsa para donar",
    },
    about: {
      sectionTitle: "Quién soy",
      description:
        "¡Hola! 😊 Soy Miyu, una streamer de Colombia.\n\nMi contenido está enfocado en retos y No-Hit. También me encanta completar juegos al 100% y obtener su platino.\n\nSiempre he creído que los videojuegos son más que entretenimiento. Son historias, desafíos y refugios que nos enseñan a resistir, levantarnos y avanzar.\n\nEste canal nació como un punto de encuentro, un lugar donde podamos aprender, compartir desafíos y crecer juntos. Aquí, cada logro es un esfuerzo compartido, y cada caída, una oportunidad para levantarnos más fuertes.",
    },
    otherChallenges: {
      title: "Mis otros desafíos",
      noHitRuns: "No-hit runs",
      otherChallenges: "Otros desafíos",
      watchOnYouTube: "Ver en YouTube →",
    },
    otherContent: {
      title: "Mi otro contenido",
      videoTag: "Vídeo",
      playlistTag: "Lista de reproducción",
      categories: {
        noHit: "No-Hit",
        challenges: "Desafíos",
        reviews: "Reseñas",
        guides: "Guías",
      },
    },
    socials: {
      title: "Mis redes",
    },
    shop: {
      sectionTitle: "Tienda",
      description:
        "¡La marca MiyuValkyrie está en preparación!\n\nPronto descubre diseños exclusivos en ropa, tazas y otros productos de merchandising.\n\nEnvío internacional disponible.",
      comingSoon: "Próximamente",
      imageAlt: "Vista previa de la tienda — próximamente",
      newsletterCta: "Únete al newsletter en MiyuValkyrie.store",
    },
    footer: {
      home: "Inicio",
      currentChallenge: "Desafío actual",
      charityStream: "Stream benéfico",
      about: "Quién soy",
      shop: "Tienda",
      otherContent: "Mi otro contenido",
      socials: "Mis redes",
      signature: "ProbablyYume© de Francia con ❤️",
      legalNotice: "Aviso legal",
    },
    legalNotice: {
      title: "Aviso legal",
      editor: {
        title: "Editores del sitio",
        name: "MiyuValkyrie (propietaria) / ProbablyYume (desarrollador)",
      },
      contact: {
        title: "Contacto",
        email: "miyuvalkyrie@gmail.com",
      },
      publisher: {
        title: "Responsable de la publicación",
        name: "MiyuValkyrie",
      },
      hosting: {
        title: "Alojamiento",
        description:
          "El sitio está alojado por GitHub Pages, servicio proporcionado por GitHub, Inc. (Estados Unidos).",
      },
      personalData: {
        title: "Datos personales",
        description:
          "Este sitio no recopila, almacena ni procesa ningún dato personal. No se utilizan cookies, herramientas de seguimiento ni publicidad.",
        links:
          "Los enlaces presentes en el sitio redirigen a plataformas de terceros (Twitch, YouTube, redes sociales) con sus propias políticas de privacidad.",
      },
      commercial: {
        title: "Actividad comercial",
        description:
          "El sitio no tiene ningún propósito comercial. No se venden productos o servicios, directa o indirectamente.",
      },
      fundraising: {
        title: "Donaciones y recaudación benéfica",
        description:
          "Las donaciones realizadas a través de los enlaces de Tiltify de este sitio para la campaña Race to Hope 2026 están destinadas a Hope For The Day y Tiltify las dirige directamente a la cuenta de pago de la organización. No pasan por este sitio: ni el editor del sitio ni la responsable de la publicación reciben o conservan parte alguna de las donaciones. El importe neto recibido por la organización puede ser inferior al importe donado si se aplican comisiones de procesamiento de pago o de la plataforma, según las condiciones de Tiltify y del proveedor de pago. Las comisiones aplicables y las opciones disponibles para cubrirlas se muestran durante el proceso de donación.",
        feesLink: "Consultar las comisiones y condiciones de Tiltify",
      },
    },
  },
};
