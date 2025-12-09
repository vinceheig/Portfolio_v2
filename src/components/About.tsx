import { Code, Palette, Megaphone, Monitor, Sparkles } from "lucide-react";
import scrollToHome from "./helpers";

const skillCategories = [
  { icon: Code, title: "DEVELOPMENT", id: "skill-development" },
  { icon: Palette, title: "DESIGN UI/UX", id: "skill-design" },
  { icon: Sparkles, title: "CREATIVE", id: "skill-creative" },
  { icon: Megaphone, title: "MARKETING", id: "skill-marketing" },
  { icon: Monitor, title: "CMS", id: "skill-cms" },
];

const About = () => {
  const scrollToSkill = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section id="about" className="py-20 md:py-32 relative noise-overlay">
      <div className="container relative z-10">
        {/* Section header */}
        <div className="mb-12">
          <h2 className="font-display text-5xl md:text-7xl text-primary text-glow">
            À propos
          </h2>
          <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
            <button className="text-primary hover:text-foreground transition-colors" onClick={() => scrollToHome()}>Portfolio</button>
            <span>&gt;</span>
            <span>À propos</span>
          </div>
        </div>

        {/* Content grid */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          <div className="space-y-6">
            <p className="font-body text-foreground/80 leading-relaxed">
              Bienvenue sur mon portfolio. Je suis étudiant en 3ᵉ année de Bachelor en Ingénierie des Médias à la Haute École d'Ingénierie d’Yverdon-les-Bains. Passionné depuis près de dix ans par les technologies web, la production musicale et l’art digital, j’explore des approches créatives pour répondre à des défis techniques liés à la conception, au design et au développement de solutions web.
            </p>
          </div>

          {/* Professional skills */}
          <div>
            <h3 className="font-display text-2xl mb-6 text-foreground">
              Compétences
            </h3>
            <div className="flex flex-wrap gap-3">
              {skillCategories.map(({ icon: Icon, title, id }) => (
                <button
                  key={title}
                  onClick={() => scrollToSkill(id)}
                  className="px-4 py-2 border border-border text-sm font-body 
                             text-muted-foreground hover:text-primary hover:border-primary 
                             transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Icon className="w-4 h-4" />
                  {title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
