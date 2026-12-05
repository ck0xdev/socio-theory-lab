"use client";

import {
  RETAINER_PACKAGES,
  WEBSITE_PACKAGE,
  WHATSAPP_URL,
} from "@/data/site-content";

type PackagesSectionProps = {
  country: "us" | "au";
};

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

export function PackagesSection({ country }: PackagesSectionProps) {
  const currencyLabel = country === "us" ? "USD" : "AUD";

  const buildInquiryHref = (planName: string, price: string) =>
    `${WHATSAPP_URL}?text=${encodeURIComponent(
      `Hi Socio Theory Lab, I'm interested in the ${planName} package (${price} ${currencyLabel}).`,
    )}`;

  return (
    <section id="packages" className="grain">
      <div className="wrap">
        <div className="section-head">
          <h2>Strategic packages for consistent growth</h2>
          <p className="subtle">
            Monthly content &amp; performance retainers, plus website builds priced in{" "}
            {currencyLabel}.
          </p>
          <div className="rule" data-rule="" />
        </div>

        <div className="packages-grid">
          {RETAINER_PACKAGES.map((pkg) => {
            const price = pkg.prices[country];
            return (
              <article
                key={pkg.name}
                className={`card pkg-card${pkg.featured ? " pkg-featured" : ""}`}
                data-reveal=""
              >
                <div className="pkg-top">
                  <div className="pkg-meta">
                    <span className="pkg-index">{pkg.index}</span>
                    {pkg.featured && <span className="pkg-badge">Most Complete</span>}
                  </div>
                  <h3>{pkg.name}</h3>
                  <p className="pkg-tagline">{pkg.tagline}</p>
                </div>

                <div className="pkg-price-row">
                  <span className="pkg-price">{price}</span>
                  <span className="pkg-period">{pkg.period}</span>
                </div>

                <p className="pkg-ideal">
                  <strong>Ideal for:</strong> {pkg.idealFor}
                </p>

                <div className="pkg-group">
                  <p className="pkg-group-title">What&apos;s Included</p>
                  <ul className="pkg-list">
                    {pkg.included.map((item) => (
                      <li key={item}>
                        <span className="pkg-icon">
                          <CheckIcon />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pkg-group pkg-outcomes-group">
                  <p className="pkg-group-title">Expected Outcome</p>
                  <ul className="pkg-outcomes-pills">
                    {pkg.outcomes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <a
                  className={pkg.featured ? "cta pkg-cta" : "cta ghost pkg-cta"}
                  href={buildInquiryHref(pkg.name, `${price} ${pkg.period}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Choose {pkg.name}</span>
                  <ArrowUpRightIcon />
                </a>
              </article>
            );
          })}
        </div>

        <article className="card pkg-website-card" data-reveal="">
          <div className="pkg-website-lead">
            <div className="pkg-meta">
              <span className="pkg-index">{WEBSITE_PACKAGE.index}</span>
              <span className="pkg-badge">Custom Quotation Available</span>
            </div>
            <div className="pkg-website-head">
              <div>
                <h3>{WEBSITE_PACKAGE.name}</h3>
                <p className="pkg-tagline">{WEBSITE_PACKAGE.tagline}</p>
              </div>
              <div className="pkg-price-row pkg-price-row-web">
                <span className="pkg-period">{WEBSITE_PACKAGE.prefix}</span>
                <span className="pkg-price">{WEBSITE_PACKAGE.prices[country]}</span>
              </div>
            </div>
            <p className="pkg-ideal">
              <strong>Ideal for:</strong> {WEBSITE_PACKAGE.idealFor}
            </p>
            <p className="pkg-quote-note">{WEBSITE_PACKAGE.quotationNote}</p>
            <a
              className="cta pkg-cta"
              href={buildInquiryHref(
                WEBSITE_PACKAGE.name,
                `${WEBSITE_PACKAGE.prefix} ${WEBSITE_PACKAGE.prices[country]}`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Request Website Quote</span>
              <ArrowUpRightIcon />
            </a>
          </div>

          <div className="pkg-website-cols">
            <div className="pkg-group">
              <p className="pkg-group-title">What&apos;s Included</p>
              <ul className="pkg-list">
                {WEBSITE_PACKAGE.included.map((item) => (
                  <li key={item}>
                    <span className="pkg-icon">
                      <CheckIcon />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pkg-group">
              <p className="pkg-group-title">Expected Outcome</p>
              <ul className="pkg-outcomes-pills">
                {WEBSITE_PACKAGE.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
