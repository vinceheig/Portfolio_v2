import { Mail, Linkedin } from "lucide-react";
import scrollToHome from "./helpers";

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 bg-card relative noise-overlay">
      <div className="container relative z-10">
        {/* Section header */}
        <div className="mb-12">
          <h2 className="font-display text-5xl md:text-7xl text-primary text-glow">
            CONTACT
          </h2>
          <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
            <button className="text-primary hover:text-foreground transition-colors" onClick={() => scrollToHome()}>Portfolio</button>
            <span>&gt;</span>
            <span>Contact</span>
          </div>
        </div>

        {/* Contact info - centered */}
        <div className="flex flex-col items-center text-center">
          <p className="font-body text-foreground/80 leading-relaxed max-w-md mb-8">
            Vous avez une idée en tête ? Prenons contact pour discuter de votre prochain projet.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <a
              href="mailto:vrurangirwa@gmail.com"
              className="flex items-center justify-center gap-4 group"
            >
              <div className="w-12 h-12 border border-border flex items-center justify-center 
                              group-hover:border-primary group-hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <span className="font-body text-muted-foreground group-hover:text-foreground transition-colors">
                vrurangirwa@gmail.com
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/vincent-rurangirwa/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-4 group"
            >
              <div className="w-12 h-12 border border-border flex items-center justify-center 
                              group-hover:border-primary group-hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </div>
              <span className="font-body text-muted-foreground group-hover:text-foreground transition-colors">
                LinkedIn
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
