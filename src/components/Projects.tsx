import { useState } from "react";
import ProjectDialog from "./ProjectDialog";
import scrollToHome from "./helpers";

const projects = [
  {
    title: "Catalogue des Travaux de Bachelor",
    category: "Design / UX / Figma",
    description:
      "Ce projet mené dans le cadre du cours Architecture de l'information UX visait à transformer le catalogue des Travaux de Bachelor (TB) de la HEIG-VD, passant d\'une interface peu attractive et textuelle à une plateforme de découverte visuelle inspirante. Notre objectif principal était de valoriser le travail des étudiants et de faciliter la recherche d\'inspiration pour les futurs diplômés et les entreprises partenaires. Le parti-pris majeur fut de créer une expérience utilisateur immersive, s\'inspirant de la mise en page et de l\'approche visuelle d\'une plateforme comme Behance.",
    images: [
      "/assets/images/TB_Mockup.png",
      "/assets/images/TB_Figma_BTS.png",
      "/assets/images/TB_filtres.png",
      "/assets/images/TB_Details.png",
    ],
  },
  {
    title: "MX3 Artist Dashboard",
    category: "Design / UI / Figma",
    description:
      "Projet réalisé lors des Hackdays de la RTS à Genève, ce concept a été élaboré en 48 heures pour répondre aux défis d\'innovation de la plateforme musicale suisse mx3. La problématique centrale consistait à explorer comment l\'intelligence artificielle pouvait amplifier la visibilité des artistes et optimiser leur connexion avec les professionnels de l\'industrie (radios, labels). Notre équipe s\'est concentrée sur l\'axe de la \'décision guidée par les données\', avec pour objectif d\'offrir aux musiciens une vision claire et exploitable de leur impact sur le marché.\n\nLa solution proposée prend la forme d\'un tableau de bord mobile intuitif (Dashboard), centralisant les métriques essentielles de l\'artiste. Au-delà des simples statistiques d\'écoute, l\'interface visualise géographiquement l\'audience à travers la Suisse et identifie en temps réel les passages radio (\'On Air Now\'). Cet outil permet aux artistes de comprendre leur ancrage local et de cibler les partenaires de diffusion les plus pertinents, transformant ainsi des données complexes en leviers stratégiques pour le développement de leur carrière.",
    images: [
      "/assets/images/MX3_mockup.png",
    ],
    link: "https://hackdays.sparkboard.com/project/67ac65b5f0c2822879f53386",
  },
  {
    title: "MedOrbit",
    category: "Design / UI / Figma",
    description:
      "Réalisé dans le cadre du cours axé sur la maîtrise de Figma, ce projet présente \“Med Orbit\”, une application de suivi de santé pour astronautes. Basée sur une étude de personas évoluant dans un environnement à haut stress, l\'interface adopte une esthétique futuriste et scientifique. L\'objectif était de créer un outil fiable permettant une lecture immédiate des signes vitaux critiques, tout en respectant des contraintes de fonctionnalités tels que l’intégration d’un bot IA et d’une authentification. La stratégie UX se concentre sur la réactivité face au danger. Le tableau de bord offre un retour instantané sur l\'état de santé et l\'environnement. En cas d\'anomalie, un système d\'avertissement utilisant un code couleur spécifique au degré d\'urgence s\'active, redirigeant l\'utilisateur vers des protocoles étape par étape pour résoudre le problème. Le projet inclut également la conception d\'un site web de branding responsive (mobile, tablette, desktop) pour promouvoir la solution.",

    images: [
      "/assets/images/MedOrbit_Gemini_IA_Gen.png",
      "/assets/images/MedOrbit_Dashboard.png",
      "/assets/images/MedOrbit_Protocol.png",
      "/assets/images/MedOrbit_desktop.png",
    ],
  },
  {
    title: "WOAT CINEMA",
    category: "Developpment / JS ",
    description:
      "Développé dans le cadre du cours de Visualisation de données, ce projet baptisé \'WOAT Cinema\' (Worst of All Time) propose une exploration interactive des échecs cinématographiques. Notre démarche a débuté par une phase de sélection et de traitement de données : après avoir évalué plusieurs sources, nous avons développé un script python personnalisé pour convertir et nettoyer un dataset massif (plus de 45 000 films et 26 millions de notes) du format TSV vers JSON, le rendant ainsi exploitable pour nos outils d\'analyse.\n\nL\'interface finale privilégie une approche explicative et ludique, guidant l\'utilisateur à travers des visualisations SVG animées et des graphiques interactifs. Le site permet de naviguer à travers les époques pour découvrir les pires genres, les pays les moins bien notés et les tendances de flops historiques. Ce projet met en pratique les principes de la \'dataviz\' grâce à javacscript et la librairie d3 pour transformer des statistiques brutes en une narration visuelle captivante sur les pire moments du septième art.",
    images: [
      "/assets/images/WoatCinema_cover.png",
    ],
    link: "https://woat-cinema.onrender.com/",
  },
  {
    title: "Anax Radio",
    category: "Design / Creative",
    description:
      "Conçu dans le cadre d\'un module de design et communication, ce projet définit l\'identité visuelle d\'\'ANAX Radio\', une station indépendante fictive ancrée dans la culture underground. Puisant ses influences dans les scènes électronique et hip-hop, le branding rend hommage à Berlin, métropole incontournable de la techno. Cet héritage se matérialise par un logo stylisé référençant directement la célèbre tour de télévision (Fernsehturm), véritable totem de la culture alternative berlinoise.\n\nLa charte graphique déploie une esthétique industrielle et percutante, mariant une palette de gris béton et de noirs profonds à des touches électriques de \'Hazardous Green\' et \'Nuclear Green\'. Le système typographique renforce cette identité brute en associant la police de caractère \'Krok\', aux allures futuristes, à la rigueur monospaced du \'Courier New\'. L\'ensemble crée un univers visuel cohérent, à la fois audacieux et radical, reflétant l\'énergie des ondes qu\'il représente.",
    images: [
      "/assets/images/CharteGraphiqueAnaxRadio.png"
    ],
  },
];
//Scaling des images et dscr en html

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<
    typeof projects[0] | null
  >(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const handleProjectClick = (project: typeof projects[0]) => {
    setSelectedProject(project);
    setDialogOpen(true);
  };

  const displayedProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="py-20 md:py-32 relative noise-overlay">
      <div className="container relative z-10">
        {/* Section header */}
        <div className="mb-12">
          <h2 className="font-display text-5xl md:text-7xl text-primary text-glow">
            PROJETS
          </h2>
          <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
            <button
              className="text-primary hover:text-foreground transition-colors"
              onClick={() => scrollToHome()}
            >
              Portfolio
            </button>
            <span>&gt;</span>
            <span>Projets</span>
          </div>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProjects.map((project) => (
            <article
              key={project.title}
              onClick={() => handleProjectClick(project)}
              className="group relative aspect-[4/5] bg-secondary overflow-hidden 
                         border border-border hover:border-primary transition-colors cursor-pointer"
            >
              {/* Project image */}
              <img
                src={project.images[0]}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                <span className="text-xs font-body uppercase tracking-widest text-primary mb-2 block">
                  {project.category}
                </span>
                <h3 className="font-display text-3xl md:text-4xl text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground font-body line-clamp-2">
                  {project.description}
                </p>
              </div>

              {/* Hover effect */}
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity z-0" />
            </article>
          ))}
        </div>

        {/* View all link */}
        <div className="mt-12 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 font-body text-sm uppercase tracking-widest 
                       text-muted-foreground hover:text-primary transition-colors group"
          >
            {showAll ? "Voir moins de projects" : "Voir plus de projets"}
            <span className="w-8 h-px bg-current group-hover:w-12 transition-all" />
          </button>
        </div>
      </div>

      <ProjectDialog
        project={selectedProject}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </section>
  );
};

export default Projects;
