import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/company";

export function SiteLogo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" aria-label={site.name} className={inverse ? "cs-logo cs-inverse" : "cs-logo"}>
      <Image src="/brand/cherrvey-logo.png" alt="" width={60} height={60} loading="eager" />
      <span>
        {site.shortName}
        <small>Construction Services</small>
      </span>
    </Link>
  );
}
