const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden noise-overlay">
      {/* Large title */}
      <div className="container relative z-10">
        <h1 className="font-display text-[15vw] md:text-[12vw] leading-[0.85] tracking-tight text-foreground">
          PORTFOLIO
        </h1>
      </div>

      {/* Marquee */}
      <div className="absolute top-1/2 -translate-y-1/2 w-full overflow-hidden opacity-10">
        <div className="flex animate-marquee whitespace-nowrap">
          <span className="font-display text-[20vw] text-foreground mx-8">
            À PROPOS PROJETS CONTACT À PROPOS PROJETS CONTACT
          </span>
          <span className="font-display text-[20vw] text-foreground mx-8">
            À PROPOS PROJETS CONTACT À PROPOS PROJETS CONTACT
          </span>
        </div>
      </div>

      {/* Name section */}
      <div className="container relative z-10 mt-20 md:mt-32">
        <div className="max-w-md md:max-w-lg ml-auto text-right">
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl leading-none">
            Vincent
          </h2>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl leading-none">
            Rurangirwa
          </h2>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs font-body uppercase tracking-widest text-muted-foreground">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
