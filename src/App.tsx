import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/hooks/use-theme";
import { FavoritesProvider } from "@/hooks/use-favorites";
import Index from "./pages/Index";
import Poetry from "./pages/Poetry";
import Philosophy from "./pages/Philosophy";
import About from "./pages/About";
import CategoryPoems from "./pages/CategoryPoems";
import PoemDetail from "./pages/PoemDetail";
import PhilosophyEssays from "./pages/PhilosophyEssays";
import EssayDetail from "./pages/EssayDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="dark" storageKey="temple-ui-theme">
      <FavoritesProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/poetry" element={<Poetry />} />
              <Route path="/poetry/:category" element={<CategoryPoems />} />
              <Route path="/poetry/:category/:slug" element={<PoemDetail />} />
              <Route path="/philosophy" element={<Philosophy />} />
              <Route path="/philosophy/:category" element={<PhilosophyEssays />} />
              <Route path="/philosophy/:category/:slug" element={<EssayDetail />} />
              <Route path="/about" element={<About />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </FavoritesProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
