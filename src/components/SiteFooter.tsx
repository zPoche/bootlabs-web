import { siteContent } from "@/content/site";
import { CopyrightYear } from "./CopyrightYear";
import { BootLogo } from "./BootLogo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <BootLogo size={21} className="boot-logo-footer" />
        <nav aria-label="Fußzeile">
          {siteContent.footer.links.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <p>
          © <CopyrightYear fallbackYear={siteContent.footer.copyright.fallbackYear} />{" "}
          {siteContent.footer.copyright.text}
        </p>
      </div>
    </footer>
  );
}
