import Navigation from "@/components/Navigation";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FavoriteButton } from "@/components/FavoriteButton";
import { ShareButtons } from "@/components/ShareButtons";
import { poems } from "@/data/poems";

const PoemDetail = () => {
  const { category, slug } = useParams();
  
  const poem = poems.find(p => p.slug === slug && p.category === category)!;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="relative overflow-hidden pt-16">
        <div className="container mx-auto px-4 py-12">
          {/* Back Button */}
          <Button
            variant="ghost"
            className="mb-8"
            asChild
          >
            <Link to={`/poetry/${category}`}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to {category}
            </Link>
          </Button>

          {/* Article */}
          <article className="mx-auto max-w-3xl">
            {/* Header */}
            <header className="mb-12 text-center">
              <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                {poem.title}
              </h1>
              
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {poem.readTime}
                </span>
                <span>•</span>
                <span>{poem.date}</span>
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {poem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center gap-1 rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary-glow"
                  >
                    <Tag className="h-3 w-3" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex items-center justify-center gap-4">
                <FavoriteButton
                  slug={poem.slug}
                  category={poem.category}
                  type="poem"
                  title={poem.title}
                />
                <ShareButtons title={poem.title} />
              </div>
            </header>

            {/* Content */}
            <div className="rounded-2xl border border-border/40 bg-card/50 p-8 backdrop-blur-sm md:p-12">
              <div className="prose prose-invert prose-lg max-w-none">
                <div className="whitespace-pre-line font-serif text-lg leading-relaxed text-foreground/90">
                  {poem.content}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-12 text-center">
              <p className="text-sm text-muted-foreground italic">
                "Between each breath, infinity—Between each heartbeat, eternity."
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};

export default PoemDetail;
