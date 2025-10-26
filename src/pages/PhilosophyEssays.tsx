import Navigation from "@/components/Navigation";
import { ArrowLeft, Clock, ArrowRight, BookOpen, Heart } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/SearchBar";
import { TagFilter } from "@/components/TagFilter";
import { PaginationControls } from "@/components/Pagination";
import { useFavorites } from "@/hooks/use-favorites";
import { essays } from "@/data/essays";
import { useState, useMemo } from "react";

const ITEMS_PER_PAGE = 10;

const PhilosophyEssays = () => {
  const { category } = useParams();
  const { isFavorite } = useFavorites();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  
  const categoryEssays = essays.filter(essay => essay.category === category);

  // Get all unique tags from category essays
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    categoryEssays.forEach(essay => {
      essay.tags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [categoryEssays]);

  // Filter essays based on search and tags
  const filteredEssays = useMemo(() => {
    return categoryEssays.filter(essay => {
      const matchesSearch = searchQuery === "" || 
        essay.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        essay.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        essay.content.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesTags = selectedTags.length === 0 ||
        selectedTags.some(tag => essay.tags.includes(tag));
      
      return matchesSearch && matchesTags;
    });
  }, [categoryEssays, searchQuery, selectedTags]);

  // Paginate filtered essays
  const totalPages = Math.ceil(filteredEssays.length / ITEMS_PER_PAGE);
  const paginatedEssays = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredEssays.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredEssays, currentPage]);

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
    metaphysics: "Metaphysics",
    ethics: "Ethics & Morality",
    aesthetics: "Aesthetics",
    existentialism: "Existentialism"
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
            <Link to="/philosophy">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Philosophy
            </Link>
          </Button>

          {/* Header */}
          <div className="mb-12 text-center">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-accent/20 p-4">
                <BookOpen className="h-8 w-8 text-accent" />
              </div>
            </div>
            <h1 className="mb-4 text-4xl font-bold md:text-5xl lg:text-6xl">
              <span className="text-gradient">
                {categoryTitles[category || ""] || "Essays"}
              </span>
            </h1>
            <p className="text-lg text-muted-foreground">
              {filteredEssays.length} {filteredEssays.length === 1 ? 'essay' : 'essays'} in this collection
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mx-auto max-w-4xl mb-8 space-y-6">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search essays by title, content, or tags..."
            />
            <TagFilter
              tags={allTags}
              selectedTags={selectedTags}
              onTagToggle={handleTagToggle}
              onClearAll={() => setSelectedTags([])}
            />
          </div>

          {/* Essays List */}
          <div className="mx-auto max-w-4xl space-y-6">
            {paginatedEssays.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">
                  No essays found matching your search criteria.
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
                {paginatedEssays.map((essay) => {
                  const favorite = isFavorite(essay.slug, "essay");
                  return (
                    <Link
                      key={essay.slug}
                      to={`/philosophy/${category}/${essay.slug}`}
                      className="group block"
                    >
                      <article className="hover-lift rounded-2xl border border-border/40 bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 md:p-8">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-3">
                              <h2 className="text-2xl font-bold group-hover:text-gradient transition-colors md:text-3xl">
                                {essay.title}
                              </h2>
                              {favorite && (
                                <Heart className="h-5 w-5 fill-current text-red-500 flex-shrink-0" />
                              )}
                            </div>
                            <p className="mb-4 text-muted-foreground">
                              {essay.excerpt}
                            </p>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                              <span>{essay.date}</span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {essay.readTime}
                              </span>
                              {essay.tags.length > 0 && (
                                <>
                                  <span>•</span>
                                  <div className="flex flex-wrap gap-2">
                                    {essay.tags.slice(0, 3).map(tag => (
                                      <span key={tag} className="text-xs px-2 py-1 rounded-full bg-accent/20 text-accent">
                                        {tag}
                                      </span>
                                    ))}
                                    {essay.tags.length > 3 && (
                                      <span className="text-xs">+{essay.tags.length - 3}</span>
                                    )}
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                          <ArrowRight className="h-6 w-6 flex-shrink-0 text-accent transition-transform group-hover:translate-x-2" />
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

export default PhilosophyEssays;
