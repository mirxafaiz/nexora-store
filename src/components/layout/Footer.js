import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import Logo from "./Logo";
import SocialIcons from "./SocialIcons";
import { categories } from "@/data/categories";
import { accountLinks, companyLinks } from "@/data/navigation";

function FooterColumn({ title, links }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-widest text-white">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-white/70 transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Black footer with the orange corner glow (as in the reference).
export default function Footer() {
  const categoryLinks = categories.map((c) => ({ label: c.name, href: `/category/${c.slug}` }));

  return (
    <footer className="glow-panel mt-20 text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo variant="light" />
          <p className="mt-3 font-display text-sm text-brand">Modern Technology. Smarter Living.</p>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Premium audio, wearables, charging, gaming and smart home gadgets, picked for everyday life.
          </p>
          <div className="mt-6">
            <SocialIcons />
          </div>
        </div>

        <FooterColumn title="Shop" links={categoryLinks} />
        <FooterColumn title="Account" links={accountLinks} />

        <div>
          <FooterColumn title="Company" links={companyLinks} />
          <ul className="mt-8 space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-3">
              <MapPin size={16} strokeWidth={1.75} className="text-brand" aria-hidden="true" />
              Pakistan
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} strokeWidth={1.75} className="text-brand" aria-hidden="true" />
              +92 300 1234567
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} strokeWidth={1.75} className="text-brand" aria-hidden="true" />
              hello@nexora.example
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-white/50 md:flex-row md:justify-between">
          {/* Year is written directly: with cacheComponents, new Date() in a server component would need extra setup */}
          <p>© 2026 NEXORA. University portfolio project. Not a real store.</p>
          <p>Product photos: Unsplash &amp; Pexels</p>
        </Container>
      </div>
    </footer>
  );
}
