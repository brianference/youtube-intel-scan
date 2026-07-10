import { Link, useLocation } from "wouter";
import { Youtube, History, Users, Menu, PlaySquare, Lightbulb, FileText, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/ThemeToggle";

interface LayoutProps {
  children: React.ReactNode;
}

const BRAND = "YouTube Intel Scan";

/**
 * App shell: sidebar navigation, mobile drawer, theme toggle, and public GitHub link.
 */
export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard", icon: Youtube },
    { path: "/channels", label: "Channels", icon: Users },
    { path: "/videos", label: "Videos", icon: PlaySquare },
    { path: "/transcripts", label: "Transcripts", icon: FileText },
    { path: "/insights", label: "Insights", icon: Lightbulb },
    { path: "/history", label: "History", icon: History },
  ];

  const NavLinks = () => (
    <>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location === item.path;
        return (
          <Link key={item.path} href={item.path}>
            <Button
              variant="ghost"
              className={`w-full justify-start gap-3 ${
                isActive ? "bg-sidebar-accent font-semibold" : ""
              }`}
              data-testid={`link-${item.label.toLowerCase()}`}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Button>
          </Link>
        );
      })}
    </>
  );

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <aside className="hidden md:flex w-64 flex-col border-r bg-sidebar">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Youtube className="h-6 w-6 text-primary" />
            {BRAND}
          </h1>
          <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
            Transcripts → structured PM insights. AI stays grounded in the video text.
          </p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <NavLinks />
        </nav>
        <div className="p-4 border-t space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-muted-foreground">Appearance</span>
            <ThemeToggle />
          </div>
          <a
            href="https://github.com/brianference/youtube-intel-scan"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            Source on GitHub
          </a>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b flex items-center justify-between px-4 md:px-6 bg-background">
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" data-testid="button-menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <div className="p-6 border-b">
                <h1 className="text-xl font-bold flex items-center gap-2">
                  <Youtube className="h-6 w-6 text-primary" />
                  {BRAND}
                </h1>
              </div>
              <nav className="p-4 space-y-2">
                <NavLinks />
              </nav>
            </SheetContent>
          </Sheet>

          <h1 className="text-lg font-bold md:hidden flex items-center gap-2">
            <Youtube className="h-5 w-5 text-primary" />
            YT Intel
          </h1>

          <div className="flex items-center gap-2 ml-auto">
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12 py-6 md:py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

