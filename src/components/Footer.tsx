const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-display text-xl text-foreground">VR</span>
        <p className="font-body text-sm text-muted-foreground">
          © {new Date().getFullYear()} Vincent Rurangirwa. Tous droits réservés.
        </p>
        <div className="flex gap-6">
          <a
            href="https://linkedin.com/in/vincent-rurangirwa"
            target="_blank"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/vinceheig"
            target="_blank"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
