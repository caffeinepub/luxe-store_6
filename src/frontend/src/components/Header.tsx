import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsAdmin } from "../hooks/useQueries";

interface HeaderProps {
  onAdminClick: () => void;
}

export default function Header({ onAdminClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();

  const isLoggedIn = !!identity;

  const navLinks = [
    { label: "SHOP ALL", href: "#products" },
    { label: "CLOTHING", href: "#clothing" },
    { label: "PERFUMES", href: "#perfumes" },
    { label: "NEW ARRIVALS", href: "#new" },
  ];

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center h-16 gap-6">
          <a
            href="/"
            className="font-display text-2xl font-bold tracking-[0.3em] uppercase text-primary-foreground shrink-0"
            data-ocid="nav.link"
          >
            LUXE
          </a>

          <nav className="hidden lg:flex items-center gap-7 flex-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="text-xs font-sans tracking-widest uppercase text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2 flex-1 max-w-xs">
            {searchOpen ? (
              <div className="flex items-center gap-2 w-full">
                <Input
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 h-8 text-sm"
                  placeholder="Search products..."
                  autoFocus
                  data-ocid="header.search_input"
                  onBlur={() => setSearchOpen(false)}
                />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 text-xs tracking-widest uppercase text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                data-ocid="header.search_input"
              >
                <Search className="h-4 w-4" />
                <span className="hidden lg:inline">Search</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {isLoggedIn ? (
              <>
                {isAdmin && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onAdminClick}
                    className="hidden sm:flex bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-xs tracking-wider uppercase"
                    data-ocid="header.admin_button"
                  >
                    Admin
                  </Button>
                )}
                <button
                  type="button"
                  onClick={clear}
                  className="flex items-center gap-1.5 text-xs tracking-widest uppercase text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  data-ocid="header.logout_button"
                >
                  <User className="h-4 w-4" />
                  <span className="hidden lg:inline">Logout</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={login}
                disabled={isLoggingIn}
                className="flex items-center gap-1.5 text-xs tracking-widest uppercase text-primary-foreground/70 hover:text-primary-foreground transition-colors disabled:opacity-50"
                data-ocid="header.login_button"
              >
                {isLoggingIn ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <User className="h-4 w-4" />
                )}
                <span className="hidden lg:inline">Login</span>
              </button>
            )}

            <button
              type="button"
              className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              data-ocid="header.cart_button"
            >
              <ShoppingBag className="h-5 w-5" />
            </button>

            <button
              type="button"
              className="lg:hidden text-primary-foreground/70 hover:text-primary-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-ocid="header.menu_toggle"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-primary border-t border-primary-foreground/10 px-4 py-4">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="text-sm font-sans tracking-widest uppercase text-primary-foreground/80 hover:text-primary-foreground text-left"
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
            {isLoggedIn && isAdmin && (
              <button
                type="button"
                onClick={() => {
                  onAdminClick();
                  setMobileMenuOpen(false);
                }}
                className="text-sm font-sans tracking-widest uppercase text-gold hover:text-gold/80"
                data-ocid="header.admin_button"
              >
                Admin Panel
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
