import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  count?: number;
}

const CategoryCard = ({ title, description, image, link, count }: CategoryCardProps) => {
  return (
    <Link to={link} className="group block">
      <div className="hover-lift relative overflow-hidden rounded-2xl bg-card border border-border/40 backdrop-blur-sm transition-all duration-500">
        <div className="relative h-64 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
        
        <div className="relative p-6">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-2xl font-bold text-gradient">{title}</h3>
            {count && (
              <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary-glow">
                {count} pieces
              </span>
            )}
          </div>
          
          <p className="mb-4 text-sm text-muted-foreground">{description}</p>
          
          <div className="flex items-center text-sm font-medium text-secondary group-hover:text-primary-glow transition-colors">
            Explore
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
