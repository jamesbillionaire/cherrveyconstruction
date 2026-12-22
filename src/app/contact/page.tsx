import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { Suspense } from "react";
import { InquiryForm, ServiceInquiry } from "@/components/construction/inquiry-form";
import { Photo } from "@/components/construction/shared";
import { photos } from "@/lib/construction";
import { site } from "@/lib/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact & Quote Requests",
  description:
    "Contact CHERRVEY Construction Services in Misamis Oriental. Call or email our office to discuss a project or request a construction quote.",
  path: "/contact",
});
export default function ContactPage() {
  return (
    <main className="cs-site cs-contact" id="main">
      <div className="cs-wrap cs-contact-grid">
        <div>
          <p className="cs-eyebrow">Contact Cherrvey</p>
          <h1>
            Let’s talk about your project<span className="cs-stop">.</span>
          </h1>
          <p>
            Call our office or email us your plans, bill of quantities or a brief description of the
            work.
          </p>
          <address>
            <div>
              <Mail />
              <div>
                <h2>Email</h2>
                <a href={"mailto:" + site.email}>{site.email}</a>
              </div>
            </div>
            <div>
              <Phone />
              <div>
                <h2>Phone</h2>
                {site.phones.map((p) => (
                  <a key={p.href} href={p.href}>
                    {p.display}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <MapPin />
              <div>
                <h2>Office</h2>
                <a
                  href={
                    "https://www.google.com/maps/search/?api=1&query=" +
                    encodeURIComponent(site.address.display + ", Philippines")
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {site.address.line}, {site.address.city}
                  <br />
                  {site.address.province}, Philippines <ArrowUpRight />
                </a>
              </div>
            </div>
          </address>
          <Photo photo={photos.drawings} />
        </div>
        <div id="inquiry">
          <Suspense fallback={<InquiryForm />}>
            <ServiceInquiry />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
