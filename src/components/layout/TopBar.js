import Link from "next/link";
import { Globe, Phone, Truck } from "lucide-react";
import Container from "@/components/ui/Container";

// Thin black strip above the header (from the reference design).
export default function TopBar() {
  return (
    <div className="bg-ink text-[11px] font-semibold uppercase tracking-widest text-white/70">
      <Container className="flex h-9 items-center justify-center lg:justify-between">
        <span className="hidden items-center gap-2 lg:flex">
          <Globe size={14} strokeWidth={1.75} aria-hidden="true" />
          English
        </span>

        <p className="flex items-center gap-2">
          <Truck size={14} strokeWidth={1.75} className="text-brand" aria-hidden="true" />
          Free delivery on orders over Rs 5,000
        </p>

        <Link
          href="/contact"
          className="hidden items-center gap-2 transition-colors hover:text-white lg:flex"
        >
          <Phone size={14} strokeWidth={1.75} aria-hidden="true" />
          Contact Us
        </Link>
      </Container>
    </div>
  );
}
