import { ChevronRight } from "lucide-react";

import { portfolio } from "@/data/portfolio";

// "[YOUR EMAIL]" and the like are not real addresses, so they are never linked
const isPlaceholder = (value: string) => value.startsWith("[") && value.endsWith("]");

export function ContactSection() {
  const { email, handle, socials } = portfolio.contact;
  const links = socials.filter(({ label, url }) => label !== "" && url !== "");
  const at = email.indexOf("@");

  return (
    <section className="mt-6 rounded-3xl bg-surface p-6 motion-safe:animate-card-in sm:px-16 sm:py-12">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <h2 className="text-4xl font-semibold text-foreground">Contacts</h2>
        {handle && <p className="min-w-0 wrap-anywhere">{handle}</p>}
      </div>

      {email && (
        <p className="mt-10 text-lg font-semibold wrap-anywhere">
          {isPlaceholder(email) ? (
            email
          ) : (
            <a href={`mailto:${email}`} className="py-2.5 text-link hover:underline">
              {/* on narrow phones the address breaks before the @, and the arrow stays with the domain */}
              {email.slice(0, at)}
              <wbr />
              <span className="whitespace-nowrap">
                {email.slice(at)}
                <ChevronRight aria-hidden className="ml-1 inline size-5 align-middle" />
              </span>
            </a>
          )}
        </p>
      )}

      {links.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
          {links.map(({ label, url }) => (
            <li key={label}>
              {isPlaceholder(url) ? (
                label
              ) : (
                <a href={url} target="_blank" rel="noopener noreferrer" className="relative hit-area inline-block transition-colors hover:text-body">
                  {label}
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
