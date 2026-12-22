import Link from "next/link";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { SiteLogo } from "@/components/brand/site-logo";
import { site } from "@/lib/company";
import { footerNav } from "@/lib/nav";

export function SiteFooter() {
  return (
    <footer className="cs-footer">
      <div className="cs-wrap">
        <div className="cs-foot-grid">
          <div>
            <SiteLogo inverse />
            <address>
              {site.address.line}
              <br />
              {site.address.city}, {site.address.province}
              <br />
              {site.address.country}
            </address>
          </div>
          <nav aria-label="Footer">
            <h2>Company</h2>
            {footerNav.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Services">
            <h2>Services</h2>
            <Link href="/services#general-construction">General construction</Link>
            <Link href="/services#facility-upgrades">Renovations</Link>
            <Link href="/services#structured-cabling">Building systems</Link>
            <Link href="/services#testing-commissioning">Testing &amp; turnover</Link>
          </nav>
          <div>
            <h2>Get in touch</h2>
            <a href={"mailto:" + site.email}>
              <Mail />
              {site.email}
            </a>
            {site.phones.map((p) => (
              <a href={p.href} key={p.href}>
                <Phone />
                {p.display}
              </a>
            ))}
          </div>
        </div>
        <div className="cs-legal">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <a href="#main">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
