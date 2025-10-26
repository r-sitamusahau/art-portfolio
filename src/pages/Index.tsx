import Navigation from "@/components/Navigation";
import CategoryCard from "@/components/CategoryCard";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-cosmic.jpg";
import lovePoemsImg from "@/assets/category-love.jpg";
import existenceImg from "@/assets/category-existence.jpg";
import metaphysicsImg from "@/assets/philosophy-metaphysics.jpg";
import aestheticsImg from "@/assets/philosophy-aesthetics.jpg";

const Index = () => {
  const featuredPoetry = [
    {
      title: "Love & Connection",
      description: "Verses exploring the depths of human connection and the philosophy of love",
      image: lovePoemsImg,
      link: "/poetry/love",
      count: 12
    },
    {
      title: "Existence & Being",
      description: "Philosophical inquiries into the nature of existence and consciousness",
      image: existenceImg,
      link: "/poetry/existence",
      count: 18
    }
  ];

  const featuredPhilosophy = [
    {
      title: "Metaphysics",
      description: "Essays on the fundamental nature of reality, being, and the world",
      image: metaphysicsImg,
      link: "/philosophy/metaphysics",
      count: 8
    },
    {
      title: "Aesthetics",
      description: "Philosophical inquiries into beauty, art, and aesthetic experience",
      image: aestheticsImg,
      link: "/philosophy/aesthetics",
      count: 9
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16">
        <div className="absolute inset-0">
          <img 
            src={heroImg} 
            alt="Cosmic background" 
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background" />
        </div>
        
        <div className="relative container mx-auto px-4 py-32 md:py-40 lg:py-48">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-primary-glow" />
              <span className="text-sm font-medium text-primary-glow">Poetry & Philosophy</span>
            </div>
            
            <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl lg:text-7xl xl:text-8xl">
              Welcome to
              <br />
              <span className="text-gradient">Ruth Sitamusahau's Temple</span>
            </h1>
            
            <p className="mb-12 text-lg text-muted-foreground md:text-xl lg:text-2xl">
              Where ancient wisdom meets eternal verse, in halls of timeless contemplation.
              <br />
              A sacred sanctuary for seekers of truth and beauty.
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="group">
                <Link to="/poetry">
                  Explore Poetry
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="group">
                <Link to="/philosophy">
                  Read Philosophy
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Floating elements */}
        <div className="absolute left-10 top-40 h-32 w-32 rounded-full bg-primary/20 blur-3xl floating" />
        <div className="absolute right-20 top-60 h-40 w-40 rounded-full bg-accent/20 blur-3xl floating" style={{ animationDelay: '2s' }} />
      </section>

      {/* Featured Poetry */}
      <section className="relative border-t border-border/40 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="mb-2 text-3xl font-bold md:text-4xl">
                <span className="text-gradient">Featured Poetry</span>
              </h2>
              <p className="text-muted-foreground">
                Explore collections of contemplative verse
              </p>
            </div>
            <Button asChild variant="ghost" className="group">
              <Link to="/poetry">
                View All
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
              </Link>
            </Button>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2">
            {featuredPoetry.map((category) => (
              <CategoryCard key={category.title} {...category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Philosophy */}
      <section className="relative border-t border-border/40 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="mb-2 text-3xl font-bold md:text-4xl">
                <span className="text-gradient">Featured Philosophy</span>
              </h2>
              <p className="text-muted-foreground">
                Delve into philosophical inquiries and essays
              </p>
            </div>
            <Button asChild variant="ghost" className="group">
              <Link to="/philosophy">
                View All
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
              </Link>
            </Button>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2">
            {featuredPhilosophy.map((category) => (
              <CategoryCard key={category.title} {...category} />
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="relative overflow-hidden border-t border-border/40 py-20">
        <div className="absolute inset-0 bg-gradient-cosmic opacity-10" />
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <blockquote className="text-2xl font-serif italic leading-relaxed text-foreground md:text-3xl lg:text-4xl">
              "In the temple of thought, poetry and philosophy dance eternal—
              One speaks in rhythm, the other in reason, both seeking the divine."
            </blockquote>
            <p className="mt-6 text-secondary">— Ancient Inscription</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;