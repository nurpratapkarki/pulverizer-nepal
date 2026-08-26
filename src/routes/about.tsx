import { createFileRoute, Link } from "@tanstack/react-router";

import workshop from "@/assets/about-workshop.jpg";
import heroMachine from "@/assets/hero-machine.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Pulverizer Nepal — Our Workshop and Story" },
      {
        name: "description",
        content:
          "From a two-lathe workshop in Balaju to 3,400 machines across Nepal — the story, mission and contact details of Pulverizer Nepal.",
      },
      { property: "og:title", content: "About Pulverizer Nepal" },
      {
        property: "og:description",
        content: "Twenty-two years of building flour and spice grinding machines in Nepal.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="container-page pt-16 lg:pt-24">
        <div className="max-w-3xl">
          <p className="eyebrow text-navy-soft">Our story</p>
          <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">
            We started by repairing other people's machines.
          </h1>
        </div>
      </section>

      <section className="container-page py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-6 text-lg leading-relaxed text-navy-soft">
            <p>
              In 2004 Pulverizer Nepal was two lathes, a welding set and a rented shed in
              Balaju. We did not build machines then — we repaired imported ones. Chambers
              cracked at the weld, shafts ran out of true, and beaters wore in weeks because
              they had never been hardened.
            </p>
            <p>
              After five years of opening up other manufacturers' work, we knew exactly which
              parts failed and why. Our first machine, a 5 HP flour pulverizer, was designed
              backwards from that list of failures. Twenty of the first thirty went to
              customers we had previously repaired for. Most of them are still grinding.
            </p>
          </div>
          <img
            src={workshop}
            alt="Pulverizer Nepal fabrication workshop"
            loading="lazy"
            width={1400}
            height={900}
            className="w-full rounded-xl object-cover shadow-soft"
          />
        </div>
      </section>

      <section className="bg-navy-deep py-20 text-primary-foreground lg:py-28">
        <div className="container-page">
          <blockquote className="mx-auto max-w-3xl text-center font-display text-2xl font-bold leading-snug sm:text-3xl lg:text-4xl">
            <span className="text-gold">“</span>Build the machine so that the only things
            that wear out are the things we can post to you in two days.
            <span className="text-gold">”</span>
          </blockquote>
          <p className="mt-8 text-center text-sm uppercase tracking-[0.2em] text-primary-foreground/60">
            Our mission, unchanged since 2009
          </p>
        </div>
      </section>

      <section className="container-page py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <img
            src={heroMachine}
            alt="Finished pulverizer machine ready for dispatch"
            loading="lazy"
            width={1200}
            height={1200}
            className="w-full rounded-xl object-cover shadow-soft"
          />
          <div className="space-y-6 text-lg leading-relaxed text-navy-soft">
            <p>
              Today the workshop runs three fabrication bays and a balancing rig, and we ship
              machines from Jhapa to Kanchanpur. What has not changed is who answers the
              phone: the same engineers who cut the frame.
            </p>
            <p>
              We deliberately keep our range narrow. Two lines, a handful of frame sizes, and
              motors matched to what Nepali supply lines can actually carry. Narrow means we
              hold every spare in stock and every technician knows every model by hand.
            </p>
            <p>
              If your requirement genuinely sits outside what we build well, we will tell you
              so. There are only so many flour mills in this country, and we would rather
              keep the relationship than force the sale.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="container-page grid gap-10 py-16 sm:grid-cols-3 lg:py-20">
          <div>
            <p className="eyebrow text-gold">Workshop</p>
            <p className="mt-4 leading-relaxed text-navy-soft">
              Balaju Industrial District
              <br />
              Kathmandu 44600, Nepal
            </p>
          </div>
          <div>
            <p className="eyebrow text-gold">Talk to us</p>
            <p className="mt-4 leading-relaxed text-navy-soft">
              <a href="tel:+9779801234567" className="hover:text-navy">
                +977 980-123-4567
              </a>
              <br />
              <a href="mailto:sales@pulverizernepal.com" className="hover:text-navy">
                sales@pulverizernepal.com
              </a>
            </p>
          </div>
          <div>
            <p className="eyebrow text-gold">Visit</p>
            <p className="mt-4 leading-relaxed text-navy-soft">
              Sunday – Friday, 9:00 to 18:00
              <br />
              Machine demonstrations by appointment.
            </p>
            <Link
              to="/quote"
              className="mt-6 inline-flex rounded-full bg-navy px-6 py-3 text-sm font-semibold text-primary-foreground"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
