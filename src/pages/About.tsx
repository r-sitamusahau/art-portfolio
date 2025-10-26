import Navigation from "@/components/Navigation";
import { Mail, BookOpen, Brain, Feather } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="relative overflow-hidden pt-16">
        <div className="container mx-auto px-4 py-20">
          <div className="mx-auto max-w-4xl">
            {/* Header */}
            <div className="mb-16 text-center">
              <h1 className="mb-6 text-5xl font-bold md:text-6xl lg:text-7xl">
                <span className="text-gradient">About</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                A Journey Through Words and Wonder
              </p>
            </div>

            {/* Main Content */}
            <div className="space-y-12">
              <div className="rounded-2xl border border-border/40 bg-card/50 p-8 backdrop-blur-sm md:p-12">
                <div className="mb-8 flex justify-center">
                  <div className="rounded-full bg-primary/20 p-6">
                    <Feather className="h-12 w-12 text-primary-glow" />
                  </div>
                </div>
                
                <h2 className="mb-6 text-3xl font-bold text-center">The Voice Behind the Verse</h2>
                
                <div className="prose prose-invert max-w-none space-y-4 text-muted-foreground">
                  <p className="text-lg leading-relaxed">
                    Welcome to my sanctuary of thought and expression. I am a poetess and philosopher, 
                    dedicated to exploring the profound intersections where language meets meaning, 
                    where the rational embraces the mystical, and where the soul finds its voice.
                  </p>
                  
                  <p className="text-lg leading-relaxed">
                    My work bridges the ancient wisdom of philosophical inquiry with the timeless 
                    beauty of poetic expression. Through verse and essay, I seek to illuminate the 
                    fundamental questions that have captivated human consciousness since time immemorial: 
                    What does it mean to exist? How should we live? What is beauty? What is truth?
                  </p>
                  
                  <p className="text-lg leading-relaxed">
                    Each poem is a meditation, each essay a journey. I invite you to walk these 
                    paths with me, to question, to wonder, and to discover the profound in the everyday, 
                    the infinite in the finite, the eternal in the transient.
                  </p>
                </div>
              </div>

              {/* Focus Areas */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-border/40 bg-card/30 p-6 backdrop-blur-sm">
                  <BookOpen className="mb-4 h-8 w-8 text-secondary" />
                  <h3 className="mb-3 text-xl font-bold">Poetry</h3>
                  <p className="text-sm text-muted-foreground">
                    Exploring love, nature, existence, time, and the cosmos through contemplative 
                    verse that seeks to capture the ineffable and give voice to the soul's deepest yearnings.
                  </p>
                </div>
                
                <div className="rounded-xl border border-border/40 bg-card/30 p-6 backdrop-blur-sm">
                  <Brain className="mb-4 h-8 w-8 text-accent" />
                  <h3 className="mb-3 text-xl font-bold">Philosophy</h3>
                  <p className="text-sm text-muted-foreground">
                    Rigorous inquiry into metaphysics, ethics, aesthetics, and existentialism, 
                    seeking clarity and understanding in the fundamental questions of human existence.
                  </p>
                </div>
              </div>

              {/* Contact */}
              <div className="rounded-2xl border border-border/40 bg-gradient-cosmic p-8 text-center backdrop-blur-sm">
                <Mail className="mx-auto mb-4 h-10 w-10 text-foreground" />
                <h3 className="mb-3 text-2xl font-bold">Connect</h3>
                <p className="mb-6 text-muted-foreground">
                  I welcome correspondence with fellow seekers of truth and beauty.
                </p>
                <a 
                  href="mailto:sitamusahauruth@gmail.com"
                  className="inline-block rounded-full bg-background/90 px-8 py-3 font-medium text-foreground transition-all hover:bg-background hover:scale-105"
                >
                  sitamusahauruth@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
