import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="container-page py-14 lg:py-20">
        <div className="flex flex-col gap-8 border-b border-primary-foreground/15 pb-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold font-display text-sm font-extrabold text-navy-deep">
              PN
            </span>
            <div>
              <p className="font-display text-lg font-extrabold tracking-[0.14em]">
                PULVERIZER NEPAL
              </p>
              <p className="mt-1 max-w-sm text-sm text-primary-foreground/70">
                Precision-built Aata and Masala pulverizers, manufactured and serviced in Nepal
                since 2004.
              </p>
            </div>
          </div>
          <Link
            to="/quote"
            className="inline-flex w-fit items-center rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-navy-deep transition-opacity hover:opacity-90"
          >
            Request a Quote
          </Link>
        </div>

        <div className="grid gap-10 pt-10 sm:grid-cols-3">
          <div>
            <p className="eyebrow text-gold">Navigate</p>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
              <li>
                <Link to="/products" className="hover:text-primary-foreground">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-primary-foreground">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-primary-foreground">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="hover:text-primary-foreground">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary-foreground">
                  About
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-gold">Product Lines</p>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
              <li>
                <Link
                  to="/products"
                  search={{ category: "aata-pulverizer" }}
                  className="hover:text-primary-foreground"
                >
                  Aata Pulverizer
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  search={{ category: "masala-pulverizer" }}
                  className="hover:text-primary-foreground"
                >
                  Masala Pulverizer
                </Link>
              </li>
              <li>Spare parts &amp; beaters</li>
              <li>Installation &amp; servicing</li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-gold">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
              <li>Balaju Industrial District</li>
              <li>Kathmandu 44600, Nepal</li>
              <li>
                <a href="tel:+9779801234567" className="hover:text-primary-foreground">
                  +977 980-123-4567
                </a>
              </li>
              <li>
                <a
                  href="mailto:sales@pulverizernepal.com"
                  className="hover:text-primary-foreground"
                >
                  sales@pulverizernepal.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} Pulverizer Nepal. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
