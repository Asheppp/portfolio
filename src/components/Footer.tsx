import { Logo } from "./Logo";
import { SocialIcons } from "./SocialIcons";
import { Container } from "./SectionHeading";
import { getSocialLinks, navLinks, profile } from "@/data/profile";
import { publicAsset } from "@/lib/assets";

export function Footer() {
  const socials = getSocialLinks();
  const cv = publicAsset(profile.cvPath);

  return (
    <footer className="on-dark bg-footer text-white">
      <Container className="py-16 md:py-24">
        <div className="flex items-center gap-4">
          <Logo variant="dark" size={48} />
          <p className="font-serif text-[40px] font-semibold leading-none tracking-tight md:text-[72px]">
            {profile.fullName}
          </p>
        </div>

        <div className="mt-14 grid gap-10 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="section-label text-gray-400!">Contact</h2>
            <ul className="mt-3 text-sm text-gray-300">
              {profile.email ? (
                <li>
                  <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center hover:text-white">
                    {profile.email}
                  </a>
                </li>
              ) : (
                <li className="inline-flex min-h-11 items-center">Email coming soon</li>
              )}
              {profile.showPhone && profile.phone && (
                <li>
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center hover:text-white"
                  >
                    WhatsApp {profile.phone}
                  </a>
                </li>
              )}
              <li className="inline-flex min-h-11 items-center">{profile.locationLong}</li>
            </ul>
          </div>

          <div>
            <h2 className="section-label text-gray-400!">Services</h2>
            <ul className="mt-3 space-y-2 text-sm text-gray-300">
              {profile.services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="section-label text-gray-400!">Quick Links</h2>
            <ul className="mt-3 text-sm text-gray-300">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex min-h-11 items-center hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
              {cv && (
                <li>
                  <a
                    href={cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center hover:text-white"
                  >
                    Download CV
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h2 className="section-label text-gray-400!">Elsewhere</h2>
            <div className="mt-4">
              <SocialIcons links={socials} tone="dark" />
            </div>
          </div>
        </div>

        <p className="mt-14 text-sm text-gray-400">
          © {profile.copyrightYear} {profile.fullName} · {profile.domain}
        </p>
      </Container>
    </footer>
  );
}

