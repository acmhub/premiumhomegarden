import Link from "next/link";
import { navRoutes, productLinks } from "@/data/routes";
import { emailLink, phoneLink, socialNetworks } from "@/data/socials";
import { SITE_NAME } from "@/lib/site";
import Logo from "./logo";

const legalLinks = [
  { path: "/politica-confidentialitate", label: "Politica de Confidențialitate" },
  { path: "/politica-cookies", label: "Politica de Cookies" },
];

const linkClassName = "link-light py-1.5 leading-[1.4]";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="title-3 mb-3 !text-[19px] text-white">{children}</h3>;
}

export default function SiteFooter() {
  return (
    <footer className="bg-navy text-lg text-white/80">
      <div className="wrap pb-8 pt-[clamp(64px,5.6vw,96px)]">
        <div className="grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-8 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-3">
            <Link href="/" aria-label="Home & Garden Premium Solutions, acasă" className="inline-block">
              <Logo size="footer" />
            </Link>
          </div>

          <div className="col-span-2 lg:col-span-4">
            <FooterHeading>Produse</FooterHeading>
            <div className="columns-2 gap-8">
              {productLinks.map(({ path, label }) => (
                <Link href={path} className={`${linkClassName} block break-inside-avoid`} key={path}>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start max-sm:text-[17px] lg:col-span-2">
            <FooterHeading>Navigație</FooterHeading>
            {navRoutes.map(({ path, label }) => (
              <Link href={path} className={linkClassName} key={path}>
                {label}
              </Link>
            ))}
          </div>

          <div className="flex min-w-0 flex-col items-start max-sm:text-[17px] lg:col-span-3">
            <FooterHeading>Contact</FooterHeading>
            {[emailLink, phoneLink].map(({ href, label }) => (
              <a href={href} className={`${linkClassName} max-w-full [overflow-wrap:anywhere]`} key={href}>
                {label}
              </a>
            ))}
            {socialNetworks.map(({ href, Icon, label }) => (
              <a href={href} target="_blank" rel="noopener noreferrer" className={`${linkClassName} flex items-center gap-2.5`} key={href}>
                <Icon size={16} aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-[clamp(48px,5vw,72px)] flex flex-wrap gap-x-8 gap-y-2 text-[17px]">
          <span className="mr-auto">
            © {SITE_NAME} {new Date().getFullYear()}
          </span>
          {legalLinks.map(({ path, label }) => (
            <Link href={path} className="link-light" key={path}>
              {label}
            </Link>
          ))}
        </div>

        <div className="mt-4 text-sm">
          <span className="text-white/75">
            Website realizat de{" "}
            <a href="https://websightify.ro" target="_blank" className="text-[#f26074]">
              Websightify
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
