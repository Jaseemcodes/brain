import Link from "next/link";
import Logo from "./Logo";
import { pillars, site } from "@/lib/site";

export default function Footer() {
  const { phone, email, address } = site.contact;
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-soft">
            Financial, legal and liaisoning advice for businesses that need experienced thinking without a full-time hire.
          </p>
          <div className="mt-4 space-y-1 text-sm text-ink-soft">
            {phone && <p>{phone}</p>}
            {email && <p>{email}</p>}
            {address && <p>{address}</p>}
          </div>
        </div>
        {pillars.slice(0, 2).map((p) => (
          <div key={p.key}>
            <Link href={p.href} className="font-display text-sm font-semibold">
              {p.title}
            </Link>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              {p.children.map((c) => (
                <li key={c.slug}>
                  <Link href={`${p.href}/${c.slug}`} className="hover:text-sky">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="font-display text-sm font-semibold">Company</p>
          <ul className="mt-4 space-y-2 text-sm text-ink-soft">
            {[
              ["Corporate Liaisoning", "/corporate-liaisoning"],
              ["Strategic Advisory", "/strategic-advisory"],
              ["Industries", "/industries"],
              ["Insights", "/insights"],
              ["About", "/about"],
              ["Contact", "/contact"],
            ].map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="hover:text-sky">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-ink-soft sm:px-6 md:flex-row md:justify-between">
          <p>© Brain On Rent. All rights reserved.</p>
          <p className="max-w-2xl">
            Information on this website is general in nature and is not legal or financial advice for any specific case. Court and
            tribunal representation, where needed, is handled by independent advocates.
          </p>
        </div>
      </div>
    </footer>
  );
}
