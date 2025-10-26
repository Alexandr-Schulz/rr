import Link from "next/link";
import Logo from "@/components/Logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* About section */}
          <div className="space-y-4 text-center">
            <Link href="#hero" className="inline-block">
              <Logo />
            </Link>
            <p className="text-sm text-foreground/60 max-w-md mx-auto">
              ImHaus.app ist ein Gemeinschaftsprojekt für Inklusion und Unterstützung im Wohnalltag.
            </p>
          </div>

          {/* Contact section */}
          <div className="space-y-4 text-center">
            <h3 className="font-semibold text-foreground mb-4">Kontakt</h3>
            <div className="space-y-3 text-sm text-foreground/80">
              <div>
                <p className="font-medium mb-1">Projektleiter</p>
                <p className="text-foreground/60">Florin Frohberger</p>
              </div>
              <div>
                <p className="font-medium mb-1">Telefon</p>
                <a href="tel:+4917664317339" className="text-foreground/60 hover:text-foreground transition-colors">
                  +49 176 64317339
                </a>
              </div>
              <div>
                <p className="font-medium mb-1">Email</p>
                <a href="mailto:florinfrohberger@gmail.com" className="text-foreground/60 hover:text-foreground transition-colors">
                  florinfrohberger@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t text-center text-sm text-foreground/60">
          <p>© {year} Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
}



