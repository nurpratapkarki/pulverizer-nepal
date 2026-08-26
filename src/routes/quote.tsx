import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title: "Request a Quote — Pulverizer Nepal" },
      {
        name: "description",
        content:
          "Tell us your daily output, material and power supply. We reply with a specific machine, price and delivery date.",
      },
      { property: "og:title", content: "Request a Quote — Pulverizer Nepal" },
      {
        property: "og:description",
        content: "Get a machine recommendation and price for your flour or masala unit.",
      },
    ],
  }),
  component: QuotePage,
});

const fieldClass =
  "mt-2 w-full border-b-2 border-border bg-transparent pb-2.5 text-navy outline-none transition-colors focus:border-gold placeholder:text-muted-foreground";

function QuotePage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="container-page grid gap-14 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
      <div>
        <p className="eyebrow text-navy-soft">Request a quote</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">
          Tell us what you grind. We'll size the machine.
        </h1>
        <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
          Daily output, material and your power supply are all we need to recommend a
          specific model with a price and a delivery date.
        </p>
        <a
          href="https://wa.me/9779801234567"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-sm font-bold text-primary-foreground"
        >
          <MessageCircle className="size-5" /> Or message us on WhatsApp
        </a>
      </div>

      <form
        className="space-y-8"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
          toast.success("Thanks — we'll reply within one working day.");
        }}
      >
        <div>
          <label className="eyebrow text-navy-soft" htmlFor="name">
            Your name
          </label>
          <input id="name" required placeholder="Full name" className={fieldClass} />
        </div>
        <div>
          <label className="eyebrow text-navy-soft" htmlFor="phone">
            Phone
          </label>
          <input id="phone" required placeholder="98XXXXXXXX" className={fieldClass} />
        </div>
        <div>
          <label className="eyebrow text-navy-soft" htmlFor="location">
            District
          </label>
          <input id="location" placeholder="e.g. Chitwan" className={fieldClass} />
        </div>
        <div>
          <label className="eyebrow text-navy-soft" htmlFor="requirement">
            What do you need to grind?
          </label>
          <textarea
            id="requirement"
            rows={4}
            required
            placeholder="Material, daily kilograms, and your power supply"
            className={fieldClass}
          />
        </div>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-8 py-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy-deep sm:w-auto"
        >
          <Send className="size-4" /> {sent ? "Request sent" : "Send request"}
        </button>
      </form>
    </div>
  );
}
