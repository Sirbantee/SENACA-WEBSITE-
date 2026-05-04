import ScrollReveal from "./ScrollReveal";

interface PageHeroProps {
  badge: string;
  title: string;
  description: string;
  backgroundImage?: string;
}

const PageHero = ({ badge, title, description, backgroundImage }: PageHeroProps) => (
  <section className="relative min-h-[40vh] sm:min-h-[55vh] flex items-end overflow-hidden">
    {backgroundImage && (
      <>
        <img
          src={backgroundImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay photo-grain" />
      </>
    )}
    {!backgroundImage && (
      <div className="absolute inset-0 bg-primary" />
    )}
    <div className="relative max-w-7xl mx-auto section-padding py-12 sm:py-20 w-full">
      <ScrollReveal>
        <span className="label-caps text-gold mb-3 sm:mb-4 inline-block">{badge}</span>
        <h1 className="heading-display text-primary-foreground mb-3 sm:mb-4">{title}</h1>
        <p className="body-text text-primary-foreground/70 max-w-2xl">{description}</p>
      </ScrollReveal>
    </div>
  </section>
);

export default PageHero;
