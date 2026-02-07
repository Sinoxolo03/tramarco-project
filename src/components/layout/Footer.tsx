import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">TT</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-semibold text-foreground">Tramarco Trading</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wide">International (Pty) Ltd</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Quality homeware, stationery & toys manufactured and distributed across South Africa since 1990.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Quick Links</h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <Link to="/catalogue" className="hover:text-foreground transition-colors">
                Full Catalogue
              </Link>
              <Link to="/new-items" className="hover:text-foreground transition-colors">
                New Items
              </Link>
              <Link to="/catalogue-a-m" className="hover:text-foreground transition-colors">
                Catalogue A–M
              </Link>
              <Link to="/catalogue-n-z" className="hover:text-foreground transition-colors">
                Catalogue N–Z
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-5">
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Categories</h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <Link to="/catalogue?category=homeware" className="hover:text-foreground transition-colors">
                Homeware
              </Link>
              <Link to="/catalogue?category=stationery" className="hover:text-foreground transition-colors">
                Stationery
              </Link>
              <Link to="/catalogue?category=toys" className="hover:text-foreground transition-colors">
                Toys
              </Link>
              <Link to="/catalogue?category=plasticware" className="hover:text-foreground transition-colors">
                Plasticware
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-5">
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Contact</h4>
            <div className="flex flex-col gap-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                <span>1 Cape Road, Industrial Area, Kariega, 6229, South Africa</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent" />
                <span>+27 (0) 41 992 1234</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" />
                <span>info@tramarco.co.za</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Tramarco Trading International (Pty) Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
