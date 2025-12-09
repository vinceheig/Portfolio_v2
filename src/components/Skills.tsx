import { Code, Palette, Megaphone, Monitor, Sparkles } from "lucide-react";
import scrollToHome from "./helpers";

const skillCategories = [
  {
    icon: Code,
    title: "DEVELOPMENT",
    id: "skill-development",
    skills: ["Javascript", "PHP", "HTML/CSS", "Vue.js", "Laravel", "Git", "MongoDB", "SQL"],
  },
  {
    icon: Palette,
    title: "DESIGN UI/UX",
    id: "skill-design",
    skills: ["Figma", "Illustrator", "InDesign"],
  },
  {
    icon: Sparkles,
    title: "CREATIVE",
    id: "skill-creative",
    skills: ["Photoshop", "FL Studio", "Audacity"],
  },
  {
    icon: Megaphone,
    title: "MARKETING",
    id: "skill-marketing",
    skills: ["Google ADS", "Clarity", "Eyetracking", "Analytics"],
  },
  {
    icon: Monitor,
    title: "CMS",
    id: "skill-cms",
    skills: ["WordPress", "WooCommerce", "Shopify"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-32 bg-card relative noise-overlay">
      <div className="container relative z-10">
        <div className="mb-12">
          <h2 className="font-display text-5xl md:text-7xl text-primary text-glow">
            Compétences
          </h2>
          <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
            <button className="text-primary hover:text-foreground transition-colors" onClick={() => scrollToHome()}>Portfolio</button>
            <span>&gt;</span>
            <span>Compétences</span>
          </div>
        </div>
        {/* Skills list */}
        <div className="space-y-10">
          {skillCategories.map(({ icon: Icon, title, id, skills }) => (
            <div
              key={title}
              id={id}
              className="border-t border-border pt-6 scroll-mt-24"
            >
              <div className="flex items-center gap-3 mb-4">
                <Icon className="w-5 h-5 text-primary" />
                <h3 className="font-display text-xl tracking-wide">{title}</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-muted-foreground font-body text-sm hover:text-foreground transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
