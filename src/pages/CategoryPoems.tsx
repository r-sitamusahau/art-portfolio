import Navigation from "@/components/Navigation";
import { ArrowLeft, Clock, ArrowRight, Heart } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/SearchBar";
import { TagFilter } from "@/components/TagFilter";
import { PaginationControls } from "@/components/Pagination";
import { useFavorites } from "@/hooks/use-favorites";
import { poems } from "@/data/poems";
import { useState, useMemo } from "react";

const ITEMS_PER_PAGE = 10;

const CategoryPoems = () => {
  const { category } = useParams();
  const { isFavorite } = useFavorites();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  
  const categoryPoems = poems.filter(poem => poem.category === category);

  // Get all unique tags from category poems
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    categoryPoems.forEach(poem => {
      poem.tags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [categoryPoems]);

  // Filter poems based on search and tags
  const filteredPoems = useMemo(() => {
    return categoryPoems.filter(poem => {
      const matchesSearch = searchQuery === "" || 
        poem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        poem.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        poem.content.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesTags = selectedTags.length === 0 ||
        selectedTags.some(tag => poem.tags.includes(tag));
      
      return matchesSearch && matchesTags;
    });
  }, [categoryPoems, searchQuery, selectedTags]);

  // Paginate filtered poems
  const totalPages = Math.ceil(filteredPoems.length / ITEMS_PER_PAGE);
  const paginatedPoems = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPoems.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPoems, currentPage]);

  // Reset to page 1 when filters change
  useMemo(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedTags]);

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const categoryTitles: Record<string, string> = {
    love: "Love & Connection",
    nature: "Nature's Wisdom",
    existence: "Existence & Being",
    time: "Time & Memory",
    cosmos: "Cosmos & Infinity"
  };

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
            <Link to="/poetry">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Poetry
            </Link>
          </Button>

          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold md:text-5xl lg:text-6xl">
              <span className="text-gradient">
                {categoryTitles[category || ""] || "Poetry Collection"}
              </span>
            </h1>
            <p className="text-lg text-muted-foreground">
              {filteredPoems.length} {filteredPoems.length === 1 ? 'poem' : 'poems'} in this collection
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mx-auto max-w-4xl mb-8 space-y-6">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search poems by title, content, or tags..."
            />
            <TagFilter
              tags={allTags}
              selectedTags={selectedTags}
              onTagToggle={handleTagToggle}
              onClearAll={() => setSelectedTags([])}
            />
          </div>

          {/* Poems List */}
          <div className="mx-auto max-w-4xl space-y-6">
            {paginatedPoems.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">
                  No poems found matching your search criteria.
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedTags([]);
                  }}
                >
                  Clear filters
                </Button>
              </div>
            ) : (
              <>
                {paginatedPoems.map((poem) => {
                  const favorite = isFavorite(poem.slug, "poem");
                  return (
                    <Link
                      key={poem.slug}
                      to={`/poetry/${category}/${poem.slug}`}
                      className="group block"
                    >
                      <article className="hover-lift rounded-2xl border border-border/40 bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 md:p-8">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-3">
                              <h2 className="text-2xl font-bold group-hover:text-gradient transition-colors md:text-3xl">
                                {poem.title}
                              </h2>
                              {favorite && (
                                <Heart className="h-5 w-5 fill-current text-red-500 flex-shrink-0" />
                              )}
                            </div>
                            <p className="mb-4 text-muted-foreground">
                              {poem.excerpt}
                            </p>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                              <span>{poem.date}</span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {poem.readTime}
                              </span>
                              {poem.tags.length > 0 && (
                                <>
                                  <span>•</span>
                                  <div className="flex flex-wrap gap-2">
                                    {poem.tags.slice(0, 3).map(tag => (
                                      <span key={tag} className="text-xs px-2 py-1 rounded-full bg-secondary/20 text-secondary">
                                        {tag}
                                      </span>
                                    ))}
                                    {poem.tags.length > 3 && (
                                      <span className="text-xs">+{poem.tags.length - 3}</span>
                                    )}
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                          <ArrowRight className="h-6 w-6 flex-shrink-0 text-secondary transition-transform group-hover:translate-x-2" />
                        </div>
                      </article>
                    </Link>
                  );
                })}
                
                <PaginationControls
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPoems;
