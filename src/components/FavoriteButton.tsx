import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/hooks/use-favorites";
import { useToast } from "@/hooks/use-toast";

interface FavoriteButtonProps {
  slug: string;
  category: string;
  type: "poem" | "essay";
  title: string;
}

export function FavoriteButton({ slug, category, type, title }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { toast } = useToast();
  const favorite = isFavorite(slug, type);

  const handleToggle = () => {
    toggleFavorite({ slug, category, type });
    toast({
      title: favorite ? "Removed from favorites" : "Added to favorites",
      description: favorite
        ? `"${title}" has been removed from your favorites.`
        : `"${title}" has been added to your favorites.`,
    });
  };

  return (
    <Button
      variant={favorite ? "default" : "outline"}
      size="icon"
      onClick={handleToggle}
      className="transition-all hover:scale-110"
    >
      <Heart className={`h-5 w-5 ${favorite ? "fill-current" : ""}`} />
      <span className="sr-only">
        {favorite ? "Remove from favorites" : "Add to favorites"}
      </span>
    </Button>
  );
}

