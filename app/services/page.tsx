import type { Metadata } from "next";
import Link from "next/link";

import { servicePages } from "./service-data";
import { ServiceFooter, ServiceHeader } from "./service-page-view";

export const metadata: Metadata = {
  title: "Water Treatment Services | Central Valley Pure Water",
  description: "Compare water softeners, whole-home filtration, and reverse osmosis in California's Central Valley. Start with a free ZIP-based Water Report or call about a private well.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Water Treatment Services | Central Valley Pure Water",
    description: "Compare practical water-treatment pathways for city water, private wells, homes, and commercial properties.",
    type: "website",
    url: "/services",
    images: [{ url: "/cvpurewater-hero.webp", width: 1586, height: 992, alt: "Central Valley Pure Water treatment systems" }],
  },
};

export default function ServicesPage() {
  const canonical = "https://www.cvpurewater.com/services";
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonical}#page`,
        name: "Central Valley Pure Water Services",
        description: "Water-treatment service options for Central Valley homes and commercial properties.",
        url: canonical,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: servicePages.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: service.title,
            url: `${canonical}/${service.slug}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.cvpurewater.com" },
          { "@type": "ListItem", position: 2, name: "Services", item: canonical },
        ],
      },
    ],
  };

  return (
    <main className="service-page service-index-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <ServiceHeader />

      <nav className="service-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Services</span></nav>

      <section className="service-index-hero">
        <p className="eyebrow light-eyebrow"><span /> Central Valley water treatment</p>
        <h1>Start with the service that matches your water and property.</h1>
        <p>Seeing scale or spots, comparing drinking-water options, or replacing an existing system? If you’re on public water, start with a free Water Report by ZIP to find your likely supplier and review public monitoring records. No signup or sales call is required to view the report.</p>
        <div className="service-hero-actions">
          <Link className="button button-call" href="/water-check">Get my free Water Report</Link>
          <a className="button button-ghost" href="tel:+15107255120"><span className="call-icon" aria-hidden="true">☎</span><span>Call (510) 725-5120</span></a>
        </div>
      </section>

      <section className="service-index-grid-section service-content-section">
        <div className="service-section-heading">
          <p className="eyebrow eyebrow-centered"><span /> Core services</p>
          <h2>Choose a clear starting point</h2>
          <p>Start with softening if scale is the main concern, whole-home filtration if a specific issue affects several taps, or reverse osmosis if you’re comparing options for one drinking-water faucet.</p>
        </div>
        <div className="service-index-grid">
          {servicePages.map((service, index) => (
            <Link href={`/services/${service.slug}`} key={service.slug}>
              <span className="service-index-number">{String(index + 1).padStart(2, "0")}</span>
              <small>{service.eyebrow}</small>
              <h2>{service.shortTitle}</h2>
              <p>{service.hero}</p>
              <ul>{service.highlights.slice(0, 3).map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
              <b>Explore {service.shortTitle.toLowerCase()} →</b>
            </Link>
          ))}
        </div>
      </section>

      <section className="service-cta-band">
        <div><span>After you compare system options</span><h2>Financing is available.</h2><p>Confirm the equipment and installation scope first. Approval and terms are set by the lender.</p></div>
        <Link href="/financing"><small>Available for eligible applicants</small><strong>Explore financing</strong><span>See how it works</span></Link>
      </section>

      <section className="service-principles service-content-section">
        <div className="service-section-heading"><p className="eyebrow"><span /> How recommendations are made</p><h2>Useful information before equipment</h2></div>
        <div className="service-decision-grid">
          <article><span>01</span><h3>Water source</h3><p>A public utility report is not a laboratory test of your tap and does not describe a private well. For a private well, start with <Link href="/services/well-water-treatment">property-specific well-water guidance</Link> and appropriate current testing.</p></article>
          <article><span>02</span><h3>Treatment goal</h3><p>Hardness, whole-home filtration, and dedicated drinking water should be discussed as distinct objectives.</p></article>
          <article><span>03</span><h3>Installation conditions</h3><p>Provider confirmation, current source review, property details, and model-specific performance control the final recommendation. <Link href="/call-for-pricing">See what goes into a quote.</Link></p></article>
        </div>
      </section>

      <ServiceFooter />
    </main>
  );
}
