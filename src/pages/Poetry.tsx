import Navigation from "@/components/Navigation";
import CategoryCard from "@/components/CategoryCard";
import lovePoemsImg from "@/assets/category-love.jpg";
import natureImg from "@/assets/category-nature.jpg";
import existenceImg from "@/assets/category-existence.jpg";
import timeImg from "@/assets/category-time.jpg";
import cosmosImg from "@/assets/category-cosmos.jpg";

const Poetry = () => {
  const categories = [
    {
      title: "Love & Connection",
      description: "Verses exploring the depths of human connection, passion, and the philosophy of love",
      image: lovePoemsImg,
      link: "/poetry/love",
      count: 12
    },
    {
      title: "Nature's Wisdom",
      description: "Contemplations on the natural world and its profound teachings",
      image: natureImg,
      link: "/poetry/nature",
      count: 15
    },
    {
      title: "Existence & Being",
      description: "Philosophical inquiries into the nature of existence and consciousness",
      image: existenceImg,
      link: "/poetry/existence",
      count: 18
    },
    {
      title: "Time & Memory",
      description: "Reflections on the passage of time, memory, and temporal existence",
      image: timeImg,
      link: "/poetry/time",
      count: 10
    },
    {
      title: "Cosmos & Infinity",
      description: "Explorations of the universe, infinity, and our place in the cosmic dance",
      image: cosmosImg,
      link: "/poetry/cosmos",
      count: 14
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="relative overflow-hidden pt-16">
        {/* Hero Section */}
        <div className="relative border-b border-border/40 bg-gradient-to-b from-primary/5 to-transparent py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl lg:text-7xl">
                <span className="text-gradient">Poetry</span>
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                Where philosophy meets verse. Explore collections of contemplative poetry 
                that bridges the rational and the ethereal, the known and the mysterious.
              </p>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -left-40 top-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
        </div>

        {/* Categories Grid */}
        <div className="container mx-auto px-4 py-20">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.title} {...category} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Poetry;
