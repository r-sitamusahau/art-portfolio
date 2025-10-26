import Navigation from "@/components/Navigation";
import CategoryCard from "@/components/CategoryCard";
import metaphysicsImg from "@/assets/philosophy-metaphysics.jpg";
import ethicsImg from "@/assets/philosophy-ethics.jpg";
import aestheticsImg from "@/assets/philosophy-aesthetics.jpg";
import existentialismImg from "@/assets/philosophy-existentialism.jpg";

const Philosophy = () => {
  const categories = [
    {
      title: "Metaphysics",
      description: "Essays on the fundamental nature of reality, being, and the world",
      image: metaphysicsImg,
      link: "/philosophy/metaphysics",
      count: 8
    },
    {
      title: "Ethics & Morality",
      description: "Explorations of right and wrong, virtue, and the good life",
      image: ethicsImg,
      link: "/philosophy/ethics",
      count: 11
    },
    {
      title: "Aesthetics",
      description: "Philosophical inquiries into beauty, art, and aesthetic experience",
      image: aestheticsImg,
      link: "/philosophy/aesthetics",
      count: 9
    },
    {
      title: "Existentialism",
      description: "Reflections on freedom, authenticity, and the meaning of existence",
      image: existentialismImg,
      link: "/philosophy/existentialism",
      count: 13
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="relative overflow-hidden pt-16">
        {/* Hero Section */}
        <div className="relative border-b border-border/40 bg-gradient-to-b from-accent/5 to-transparent py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl lg:text-7xl">
                <span className="text-gradient">Philosophy</span>
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                Systematic explorations of fundamental questions about existence, knowledge, 
                values, reason, mind, and language through rigorous philosophical inquiry.
              </p>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -left-40 top-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        </div>

        {/* Categories Grid */}
        <div className="container mx-auto px-4 py-20">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
            {categories.map((category) => (
              <CategoryCard key={category.title} {...category} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Philosophy;
