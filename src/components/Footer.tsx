import { business, nav } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-display text-2xl font-extrabold">
              O<span className="text-accent"> Vapeur</span>
            </p>
            <p className="mt-3 max-w-sm text-sm text-fg-muted">
              {business.tagline}
            </p>
            <a
              href={business.glovo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow mt-6 inline-flex rounded-full px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
            >
              Commander sur Glovo
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-fg-muted">
              Navigation
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-fg-muted transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-fg-muted">
              Informations
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={business.phoneTel}
                  className="text-sm text-fg-muted transition-colors hover:text-accent"
                >
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href="#mentions-legales"
                  className="text-sm text-fg-muted transition-colors hover:text-accent"
                >
                  Mentions légales
                </a>
              </li>
              <li>
                <a
                  href="#confidentialite"
                  className="text-sm text-fg-muted transition-colors hover:text-accent"
                >
                  Politique de confidentialité
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-fg-muted">
            © {new Date().getFullYear()} O Vapeur — {business.city}. Tous droits
            réservés.
          </p>
          <p className="text-xs text-fg-muted">
            La vente de produits de vapotage est interdite aux mineurs.
          </p>
        </div>
      </div>
    </footer>
  );
}
