import { createContext, useContext, useEffect, useState } from "react";

type FavoriteItem = {
  type: "poem" | "essay";
  slug: string;
  category: string;
};

type FavoritesContextType = {
  favorites: FavoriteItem[];
  addFavorite: (item: FavoriteItem) => void;
  removeFavorite: (slug: string, type: "poem" | "essay") => void;
  isFavorite: (slug: string, type: "poem" | "essay") => boolean;
  toggleFavorite: (item: FavoriteItem) => void;
};

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>(() => {
    const stored = localStorage.getItem("temple-favorites");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("temple-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (item: FavoriteItem) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.slug === item.slug && f.type === item.type);
      if (exists) return prev;
      return [...prev, item];
    });
  };

  const removeFavorite = (slug: string, type: "poem" | "essay") => {
    setFavorites((prev) => prev.filter((f) => !(f.slug === slug && f.type === type)));
  };

  const isFavorite = (slug: string, type: "poem" | "essay") => {
    return favorites.some((f) => f.slug === slug && f.type === type);
  };

  const toggleFavorite = (item: FavoriteItem) => {
    if (isFavorite(item.slug, item.type)) {
      removeFavorite(item.slug, item.type);
    } else {
      addFavorite(item);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}

